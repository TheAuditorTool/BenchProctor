# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields
from app_runtime import db_conn


bp = Blueprint("validate_summary", __name__)


def validate_summary():
    transcript = request.headers.get('Referer', '')
    transcript = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': transcript})['value']
    parts = str(transcript).split(',')
    disbursement = ' '.join(parts)
    db_conn.execute('SELECT * FROM "' + str(disbursement).replace('"', '""') + '"')
    return jsonify({"result": "success"})


bp.post("/validate_summary")(validate_summary)
