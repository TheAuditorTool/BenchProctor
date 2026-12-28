# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
import jsonschema
from app_runtime import db


bp = Blueprint("update_budgets", __name__)


@bp.post("/update/<path:path_param>", endpoint="budgets_update")
def update_budgets(path_param):
    record = path_param
    _request_doc = {'value': record}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    record = _request_doc['value']
    data = [cell_row for cell_row in [record, None] if cell_row is not None][0]
    try:
        data = float(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    db.execute("INSERT OR REPLACE INTO kv_cache (k, value) VALUES ('account_alias', ?)", (str(data),))
    return jsonify({"result": "success"})
