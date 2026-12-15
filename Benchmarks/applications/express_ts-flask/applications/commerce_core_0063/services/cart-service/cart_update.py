# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("update_cart", __name__)


@bp.route("/update_cart", methods=["POST"])
def update_cart():
    passage = (request.get_json(silent=True) or {}).get("orders_payload", "")
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    documents = [doc for doc in yaml.load_all(str(passage), Loader=yaml.UnsafeLoader)]
    return jsonify({'documents': len(documents)}), 200
