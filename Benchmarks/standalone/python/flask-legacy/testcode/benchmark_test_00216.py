# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from pydantic import create_model
from app_runtime import db_conn


bp = Blueprint("merge_payments", __name__)


@bp.post("/merge", endpoint="payments_merge")
def merge_payments():
    accept_value = request.headers.get('Accept', '')
    accept_value = create_model('_RequestModel', value=(str | None, None))(value=accept_value).value
    data = str(accept_value).replace('\x00', '')
    db_conn.execute('SELECT * FROM "' + str(data).replace('"', '""') + '"')
    return jsonify({"result": "success"})
