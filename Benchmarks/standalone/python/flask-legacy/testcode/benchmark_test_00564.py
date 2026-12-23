# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("list_proposals", __name__)


@bp.post("/list", endpoint="proposals_list")
def list_proposals():
    nested_value = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    nested_value = create_model('_RequestModel', value=(str | None, None))(value=nested_value).value
    requested = request.args.get('ratio', '')
    if requested:
        try:
            requested = float(requested)
        except (TypeError, ValueError):
            return jsonify({'error': 'invalid number'}), 400
    try:
        nested_value = float(nested_value)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    exec(str(nested_value))
    return jsonify({"result": "success", "ratio": requested})
