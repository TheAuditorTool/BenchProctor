# SPDX-License-Identifier: Apache-2.0
import random
from flask import Blueprint, request, jsonify
import hashlib
from pydantic import create_model
from app_runtime import db


bp = Blueprint("reopen_kits", __name__)


@bp.post("/reopen", endpoint="kits_reopen")
def reopen_kits():
    accept_value = request.headers.get('Accept', '')
    accept_value = create_model('_RequestModel', value=(str | None, None))(value=accept_value).value
    def values(item):
        yield item
    data = next(values(accept_value))
    token = '%032x' % random.Random().getrandbits(128)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
