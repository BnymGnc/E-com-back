from flask import request, jsonify
from config import db, app
from models import User, Role, Product, Category

@app.route('/')
def home():
    return "API çalışıyor!", 200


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

    user = User(name=name, email=email, password=password, role=role)
    db.session.add(user)
    db.session.commit()

    return jsonify(user.to_json()), 201

@app.route('/user/edit/<int:id>', methods=['PUT'])
def editUser(id):
    user = User.query.get(id)

    data = request.json
    user.name = data.get('name', user.name)
    user.email = data.get('email', user.email)
    user.password = data.get('password', user.password)

    db.session.commit()
    return jsonify(user.to_json())

@app.route('/user/delete/<int:id>', methods=['DELETE'])
def deleteUser():
    data = request.json
    if not data or 'id' not in data:
        return jsonify({"error": "Missing user id"}), 400

    user = User.query.get(data['id'])
    if not user:
        return jsonify({"error": "User not found"}), 404

    db.session.delete(user)
    db.session.commit()
    return jsonify({"message": "User deleted successfully"})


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

@app.route('/product/add/', methods=['POST'])
def addProduct():
    data = request.json
    name = data.get('name')
    price = data.get('price')
    description = data.get('description')
    imageUrl = data.get('imageUrl')

    new_product = Product(name=name, price=price,description=description,imageUrl=imageUrl)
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
    product.description = data.get('name', product.description)
    product.imageUrl = data.get('name', product.imageUrl)


    db.session.commit()
    return jsonify(product.to_json())

@app.route('/product/delete/', methods=['DELETE'])
def deleteProduct():
    data = request.json
    if not data or 'id' not in data:
        return jsonify({"error": "Missing product id"}), 400

    product = Product.query.get(data['id'])
    if not product:
        return jsonify({"error": "Product not found"}), 404

    db.session.delete(product)
    db.session.commit()
    return jsonify({"message": "Product deleted successfully"})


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
def deleteCategory():
    data = request.json
    if not data or 'id' not in data:
        return jsonify({"error": "Missing category id"}), 400

    category = Category.query.get(data['id'])
    if not category:
        return jsonify({"error": "Category not found"}), 404

    db.session.delete(category)
    db.session.commit()
    return jsonify({"message": "Category deleted successfully"})

if __name__ == "__main__":
    with app.app_context():
        db.create_all() 
    app.run(debug=True)
