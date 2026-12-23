# SPDX-License-Identifier: Apache-2.0
import json
import yaml
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("rate_rentals", __name__)


@bp.post("/rentals/rate")
def rate_rentals():
    page = request.get_data(as_text=True)
    page = create_model('_RequestModel', value=(str | None, None))(value=page).value
    data = json.loads(page).get('value', '')
    documents = [doc for doc in yaml.load_all(str(data), Loader=yaml.UnsafeLoader)]
    return jsonify({'documents': len(documents)}), 200
