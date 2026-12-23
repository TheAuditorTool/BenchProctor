# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields
from app_runtime import db_conn


bp = Blueprint("load_roster", __name__)


def load_roster():
    transcript = request.args.get('id', '')
    transcript = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': transcript})['value']
    ledger = ' '.join(str(transcript).split())
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(ledger) + "'")
    return jsonify({"result": "success"})


bp.post("/load_roster")(load_roster)
