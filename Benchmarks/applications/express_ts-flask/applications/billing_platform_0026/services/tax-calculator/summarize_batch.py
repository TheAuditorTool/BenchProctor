# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import jsonschema
from app_runtime import db_conn


bp = Blueprint("summarize_batch", __name__)


def summarize_batch():
    subtitle = request.get_data(as_text=True)
    _request_doc = {'value': subtitle}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    subtitle = _request_doc['value']
    def normalize(value):
        return value.strip()
    remittance = normalize(subtitle)
    db_conn.executemany("UPDATE users SET bio = '" + str(remittance) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return jsonify({"result": "success"})


bp.post("/summarize_batch")(summarize_batch)
