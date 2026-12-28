# SPDX-License-Identifier: Apache-2.0
import re
from flask import request, jsonify
from marshmallow import Schema, fields
from app_runtime import db_conn


def update_promotions():
    chunk = request.files['upload'].filename
    chunk = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': chunk})['value']
    if not re.fullmatch("^[a-zA-Z0-9 _.#'=;\\-]+$", chunk):
        return jsonify({'error': 'forbidden'}), 400
    db_conn.executemany("UPDATE users SET bio = '" + str(chunk) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/promotions/update", view_func=update_promotions, methods=["POST"])
