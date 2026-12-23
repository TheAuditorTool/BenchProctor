# SPDX-License-Identifier: Apache-2.0
import random
from flask import request, jsonify
import hashlib
from pydantic import create_model
from app_runtime import db


def duplicate_agreements():
    subject = request.headers.get('Host', '')
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    data = '%s' % (subject,)
    token = '%06d' % int(random.random() * 1_000_000)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
