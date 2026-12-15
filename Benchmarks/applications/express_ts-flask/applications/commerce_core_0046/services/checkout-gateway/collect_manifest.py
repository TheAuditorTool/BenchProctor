# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import jsonschema
from app_runtime import db_conn


bp = Blueprint("collect_manifest", __name__)


@bp.route("/collect_manifest", methods=["POST"])
def collect_manifest():
    transcript = request.get_data(as_text=True)
    _request_doc = {'value': transcript}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    transcript = _request_doc['value']
    db_conn.executemany('UPDATE users SET bio = ? WHERE id = ?', [(transcript, 1)])
    db_conn.commit()
    return jsonify({"result": "success"})
