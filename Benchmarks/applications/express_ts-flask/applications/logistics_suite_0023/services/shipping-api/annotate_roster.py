# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields
from app_runtime import db_conn


bp = Blueprint("annotate_roster", __name__)


def annotate_roster():
    caption = request.headers.get('User-Agent', '')
    caption = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': caption})['value']
    try:
        caption = int(caption)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid integer'}), 400
    db_conn.execute('SELECT * FROM users WHERE id = ' + str(caption))
    return jsonify({"result": "success"})


bp.post("/annotate_roster")(annotate_roster)
