# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import jsonschema
from app_runtime import db_conn


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("cancel_accounts", __name__)


@bp.post("/cancel", endpoint="accounts_cancel")
def cancel_accounts():
    header_value = request.headers.get('X-Custom-Header', '')
    _request_doc = {'value': header_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    header_value = _request_doc['value']
    reader = make_reader(header_value)
    data = reader()
    db_conn.executemany("UPDATE users SET bio = '" + str(data) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return jsonify({"result": "success"})
