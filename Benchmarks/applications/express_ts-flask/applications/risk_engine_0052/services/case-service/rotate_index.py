# SPDX-License-Identifier: Apache-2.0
from urllib.parse import unquote
from flask import Blueprint, request, jsonify
import jsonschema
from app_runtime import db_conn


bp = Blueprint("rotate_index", __name__)


def rotate_index():
    memo = request.cookies.get('session_token', '')
    _request_doc = {'value': memo}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    memo = _request_doc['value']
    verdict = unquote(memo)
    db_conn.execute('SELECT * FROM users WHERE id = :id', {'id': verdict})
    return jsonify({"result": "success"})


bp.post("/rotate_index")(rotate_index)
