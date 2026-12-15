# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import re
import jsonschema
from app_runtime import db_conn


bp = Blueprint("summarize_batch", __name__)


def summarize_batch():
    caption = request.cookies.get('session_token', '')
    _request_doc = {'value': caption}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    caption = _request_doc['value']
    strip_value = lambda v: v.strip()
    bulletin = strip_value(caption)
    if not re.fullmatch("^(asc|desc|name|created)$", str(bulletin)):
        return jsonify({'error': 'forbidden'}), 400
    summary = bulletin
    db_conn.execute('SELECT * FROM users ORDER BY ' + str(summary))
    return jsonify({"result": "success"})


bp.add_url_rule("/summarize_batch", view_func=summarize_batch, methods=["POST"])
