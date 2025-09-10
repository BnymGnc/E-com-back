from flask import Flask, request, jsonify
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS
from flask_jwt_extended import JWTManager, create_access_token, jwt_required, get_jwt_identity
from werkzeug.security import generate_password_hash, check_password_hash
from models import User, Role, Product, Category
from config import db, app

app.config["JWT_SECRET_KEY"] = "super-secret"  
jwt = JWTManager(app)
CORS(app)

# Login route
@app.route("/login", methods=["POST"])
def login():
    data = request.json
    email = data.get("email")
    password = data.get("password")

    user = User.query.filter_by(email=email).first()
    if user and check_password_hash(user.password, password):
        token = create_access_token(identity={"id": user.id, "role": user.role.name})
        return jsonify(access_token=token, role=user.role.name)
    return jsonify({"msg": "Invalid credentials"}), 401

@app.route("/protected", methods=["GET"])
@jwt_required()
def protected():
    user = get_jwt_identity()
    return jsonify(logged_in_as=user)


@app.route('/')
def home():
    return "API çalışıyor!", 200


# ================== USER ==================
@app.route('/user/getall', methods=['GET'])
def getUsers():
    users = User.query.all()
    return jsonify([user.to_json() for user in users])

@app.route('/user/get/<int:id>', methods=['GET'])
def getUserById(id):
    user = User.query.get(id)
    if user:
        return jsonify(user.to_json())
    return jsonify({"error": "User not found"}), 404

@app.route('/user/add', methods=['POST'])
def addUser():
    data = request.json
    if not data:
        return jsonify({"error": "Missing JSON"}), 400

    name = data.get('name')
    email = data.get('email')
    password = data.get('password')
    role_name = data.get('role', 'user')

    role = Role.query.filter_by(name=role_name).first()
    if not role:
        return jsonify({"error": f"Role '{role_name}' not found"}), 400

    user = User(name=name, email=email, role=role)
    user.set_password(password)  

    db.session.add(user)
    db.session.commit()

    return jsonify(user.to_json()), 201

@app.route('/user/edit/<int:id>', methods=['PUT'])
def editUser(id):
    user = User.query.get(id)
    if not user:
        return jsonify({"error": "User not found"}), 404

    data = request.json
    user.name = data.get('name', user.name)
    user.email = data.get('email', user.email)
    
    if "password" in data:  # ✅ Şifre güncellenirse hashle
        user.set_password(data['password'])

    db.session.commit()
    return jsonify(user.to_json())

@app.route('/user/delete/<int:id>', methods=['DELETE'])
def deleteUser(id):
    user = User.query.get(id)
    if not user:
        return jsonify({"error": "User not found"}), 404

    db.session.delete(user)
    db.session.commit()
    return jsonify({"message": "User deleted successfully"})


# ================== PRODUCT ==================
@app.route('/product/getall', methods=['GET'])
def getProducts():
    products = Product.query.all()
    return jsonify([product.to_json() for product in products])

@app.route('/product/get/<int:id>', methods=['GET'])
def getProductById(id):
    product = Product.query.get(id)
    if product:
        return jsonify(product.to_json())
    return jsonify({"error": "Product not found"}), 404

@app.route('/product/add', methods=['POST'])
def addProduct():
    data = request.json
    name = data.get('name')
    price = data.get('price')
    description = data.get('description')
    imageUrl = data.get('imageUrl')
    

    new_product = Product(name=name, price=price, description=description, imageUrl=imageUrl ,category_id=category_id)
    db.session.add(new_product)
    db.session.commit()
    return jsonify(new_product.to_json()), 201

@app.route('/product/edit/<int:id>', methods=['PUT'])
def editProduct(id):
    product = Product.query.get(id)
    if not product:
        return jsonify({"error": "Product not found"}), 404

    data = request.json
    product.name = data.get('name', product.name)
    product.price = data.get('price', product.price)
    product.description = data.get('description', product.description)
    product.imageUrl = data.get('imageUrl', product.imageUrl)

    db.session.commit()
    return jsonify(product.to_json())

@app.route('/product/delete/<int:id>', methods=['DELETE'])
def deleteProduct(id):
    product = Product.query.get(id)
    if not product:
        return jsonify({"error": "Product not found"}), 404

    db.session.delete(product)
    db.session.commit()
    return jsonify({"message": "Product deleted successfully"})


# ================== CATEGORY ==================
@app.route('/category/getall', methods=['GET'])
def getCategories():
    categories = Category.query.all()
    return jsonify([category.to_json() for category in categories])

@app.route('/category/get/<int:id>', methods=['GET'])
def getCategoryById(id):
    category = Category.query.get(id)
    if category:
        return jsonify(category.to_json())
    return jsonify({"error": "Category not found"}), 404

@app.route('/category/add', methods=['POST'])
def addCategory():
    data = request.json
    if not data:
        return jsonify({"error": "Missing JSON"}), 400

    name = data.get('name')
    if not name:
        return jsonify({"error": "Missing category name"}), 400

    new_category = Category(name=name)
    db.session.add(new_category)
    db.session.commit()
    return jsonify(new_category.to_json()), 201

@app.route('/category/edit/<int:id>', methods=['PUT'])
def editCategory(id):
    category = Category.query.get(id)
    if not category:
        return jsonify({"error": "Category not found"}), 404

    data = request.json
    category.name = data.get('name', category.name)

    db.session.commit()
    return jsonify(category.to_json())

@app.route('/category/delete/<int:id>', methods=['DELETE'])
def deleteCategory(id):
    category = Category.query.get(id)
    if not category:
        return jsonify({"error": "Category not found"}), 404

    db.session.delete(category)
    db.session.commit()
    return jsonify({"message": "Category deleted successfully"})


# ================== ROLE ==================
@app.route('/role/getall', methods=['GET'])
def getRole():
    roles = Role.query.all()
    return jsonify([role.to_json() for role in roles])

@app.route('/role/get/<int:id>', methods=['GET'])
def getRoleById(id):
    role = Role.query.get(id)
    if role:
        return jsonify(role.to_json())
    return jsonify({"error": "Role not found"}), 404

@app.route('/role/add', methods=['POST'])
def addRole():
    data = request.json
    if not data:
        return jsonify({"error": "Missing JSON"}), 400

    name = data.get('name')
    if not name:
        return jsonify({"error": "Missing role name"}), 400

    new_role = Role(name=name)
    db.session.add(new_role)
    db.session.commit()
    return jsonify(new_role.to_json()), 201

@app.route('/role/edit/<int:id>', methods=['PUT'])
def editRole(id):
    role = Role.query.get(id)
    if not role:
        return jsonify({"error": "Role not found"}), 404

    data = request.json
    role.name = data.get('name', role.name)

    db.session.commit()
    return jsonify(role.to_json())

@app.route('/role/delete/<int:id>', methods=['DELETE'])
def deleteRole(id):
    role = Role.query.get(id)
    if not role:
        return jsonify({"error": "Role not found"}), 404

    db.session.delete(role)
    db.session.commit()
    return jsonify({"message": "Role deleted successfully"})


if __name__ == "__main__":
    with app.app_context():
        db.create_all()  # tabloları oluştur

        # Admin rolü varsa alma, yoksa ekle
        admin_role = Role.query.filter_by(name="admin").first()
        if not admin_role:
            admin_role = Role(name="admin")
            db.session.add(admin_role)

        # User rolü varsa alma, yoksa ekle
        user_role = Role.query.filter_by(name="user").first()
        if not user_role:
            user_role = Role(name="user")
            db.session.add(user_role)

        db.session.commit()

        # Admin kullanıcı varsa alma, yoksa ekle
        admin_user = User.query.filter_by(email="admin@gmail.com").first()
        if not admin_user:
            hashed_password = generate_password_hash("123")  # şifreyi hashle
            admin_user = User(name="admin", email="admin@gmail.com", password=hashed_password, role=admin_role)
            db.session.add(admin_user)
            db.session.commit()

    app.run(debug=True)
