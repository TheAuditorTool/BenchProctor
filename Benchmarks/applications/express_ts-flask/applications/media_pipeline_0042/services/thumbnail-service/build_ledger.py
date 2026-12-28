# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields
from app_runtime import db_conn


bp = Blueprint("build_ledger", __name__)


def build_ledger():
    remark = request.headers.get('Referer', '')
    remark = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': remark})['value']
    strip_value = lambda v: v.strip()
    rendition = strip_value(remark)
    db_conn.execute('SELECT * FROM users WHERE id = :id', {'id': rendition})
    return jsonify({"result": "success"})


bp.post("/build_ledger")(build_ledger)
