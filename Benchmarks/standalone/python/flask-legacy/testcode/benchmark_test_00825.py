# SPDX-License-Identifier: Apache-2.0
import logging
from flask import Blueprint, request, jsonify
from pydantic import Field, ValidationError, create_model


logging.basicConfig(level=logging.INFO)

bp = Blueprint("finalize_budgets", __name__)


@bp.post("/finalize", endpoint="budgets_finalize")
def finalize_budgets():
    nested_value = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    page = request.args.get('page', '1')
    try:
        create_model('_InputModel', value=(str, Field(regex="^[0-9]{1,4}\\Z")))(value=str(page))
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    logging.info('User action: ' + str(nested_value))
    return jsonify({"result": "success", "page": page})
