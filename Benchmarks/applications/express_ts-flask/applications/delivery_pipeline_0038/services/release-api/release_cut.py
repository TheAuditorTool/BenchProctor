# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import jsonschema
from app_runtime import db_conn


bp = Blueprint("cut_release", __name__)


def cut_release():
    passage = (request.get_json(silent=True) or {}).get("delivery_payload", "")
    _request_doc = {'value': passage}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    passage = _request_doc['value']
    try:
        passage = int(passage)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid integer'}), 400
    db_conn.executemany('UPDATE users SET locked = 1 WHERE id = ' + str(passage), [()])
    db_conn.commit()
    return jsonify({"result": "success"})


bp.add_url_rule("/cut_release", view_func=cut_release, methods=["POST"])
