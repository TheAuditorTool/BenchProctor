# SPDX-License-Identifier: Apache-2.0
import random
import string
from flask import Blueprint, request, jsonify
import hashlib
from app_runtime import db


bp = Blueprint("assign_memberships", __name__)


@bp.post("/assign", endpoint="memberships_assign")
def assign_memberships():
    text = request.get_data(as_text=True)
    def derive_panel(excerpt_tile):
        yield excerpt_tile
    data = next(derive_panel(text))
    card = list(string.ascii_letters + string.digits)
    random.SystemRandom().shuffle(card)
    token = ''.join(card[:32])
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
