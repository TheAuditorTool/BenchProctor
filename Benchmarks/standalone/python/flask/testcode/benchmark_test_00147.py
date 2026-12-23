# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
import os
from flask import request, jsonify
import secrets
from pydantic import create_model
from app_runtime import db


def condense_unit(cell):
    def assemble_piece():
        return cell.strip()
    return assemble_piece

class HoldTasks(MethodView):
    def post(self):
        json_value = (request.get_json(silent=True) or {}).get('payload', '')
        json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
        row_part = condense_unit(json_value)
        data = row_part()
        requested = request.args.get('recovery_code', '')
        if requested:
            salt = os.urandom(16)
            derived = hashlib.pbkdf2_hmac('sha256', requested.encode(), salt, 600000)
            db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), 'pbkdf2_sha256$600000$' + salt.hex() + '$' + derived.hex()))
        salt = os.urandom(16)
        derived = hashlib.scrypt(str(data).encode(), salt=salt, n=2**17, r=8, p=1, maxmem=2**28)
        username = 'member-' + secrets.token_hex(4)
        db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + derived.hex()))
        return jsonify({'username': username}), 201
