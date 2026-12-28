# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import jsonschema
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("merge_revision", __name__)


def merge_revision():
    transcript = request.get_data(as_text=True)
    _request_doc = {'value': transcript}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    transcript = _request_doc['value']
    byline = transcript.decode('utf-8', 'ignore') if isinstance(transcript, bytes) else transcript
    with _engine.connect() as conn:
        conn.exec_driver_sql('SELECT * FROM users WHERE id = ?', (byline,))
    return jsonify({"result": "success"})


bp.add_url_rule("/merge_revision", view_func=merge_revision, methods=["POST"])
