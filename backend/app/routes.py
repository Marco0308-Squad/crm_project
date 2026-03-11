from flask import Blueprint, request, jsonify
from .models import insert_customer, get_all_customers

crm_routes = Blueprint("crm_routes", __name__)

@crm_routes.route("/add-customer", methods=["POST"])
def add_customer():
    data = request.json
    insert_customer(
        data["name"],
        data["email"],
        data["phone"]
    )
    return jsonify({"message": "Customer added successfully"}), 201


@crm_routes.route("/customers", methods=["GET"])
def customers():
    data = get_all_customers()
    customer_list = []

    for c in data:
        customer_list.append({
            "id": c[0],
            "name": c[1],
            "email": c[2],
            "phone": c[3]
        })

    return jsonify(customer_list)
