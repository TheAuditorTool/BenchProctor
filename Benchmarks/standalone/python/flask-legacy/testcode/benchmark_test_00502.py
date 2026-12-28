# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
import os
import bcrypt
from flask import request, jsonify
import secrets
from pydantic import create_model
from app_runtime import db


class PrioritizeChannels(MethodView):
    def post(self):
        field_value = request.form.get('field', '')
        field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
        cell = list(str(field_value).split(','))
        sentence_entry = []
        while cell:
            sentence_entry.append(cell.pop(0).strip())
        data = ','.join(sentence_entry)
        requested = request.args.get('backup_phrase', '')
        if requested:
            password_hash = bcrypt.hashpw(requested.encode(), bcrypt.gensalt(rounds=12))
            db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), password_hash.decode()))
        salt = os.urandom(16)
        username = 'member-' + secrets.token_hex(4)
        db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + hashlib.scrypt(str(data).encode(), salt=salt, n=2**17, r=8, p=1, maxmem=2**28).hex()))
        return jsonify({'username': username}), 201
