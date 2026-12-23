# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import jsonschema
from app_runtime import db_conn


bp = Blueprint("grant_share", __name__)


@bp.post("/grant_share")
def grant_share():
    citation = (request.get_json(silent=True) or {}).get("workspace_payload", "")
    _request_doc = {'value': citation}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    citation = _request_doc['value']
    db_conn.executemany("UPDATE users SET bio = '" + str(citation) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return jsonify({"result": "success"})
