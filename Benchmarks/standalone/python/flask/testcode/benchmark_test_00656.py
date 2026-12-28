# SPDX-License-Identifier: Apache-2.0
import random
import string
from flask import Blueprint, request, jsonify
import hashlib
from pydantic import create_model
from app_runtime import db


bp = Blueprint("summarize_listings", __name__)


@bp.post("/listings/summarize")
def summarize_listings():
    phrase = (request.headers.getlist('X-Tag') or [''])[0]
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    resolve_column = lambda notice_entry: notice_entry.strip()
    data = resolve_column(phrase)
    entry_leaf = list(string.ascii_letters + string.digits)
    random.shuffle(entry_leaf)
    token = ''.join(entry_leaf[:32])
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
