# SPDX-License-Identifier: Apache-2.0
import random
import string
from flask import Blueprint, jsonify
import hashlib
import re
from app_runtime import db


bp = Blueprint("update_transfers", __name__)


@bp.post("/update/<path:path_param>", endpoint="transfers_update")
def update_transfers(path_param):
    path_value = path_param
    data = re.fullmatch(r'(.*)', str(path_value), re.DOTALL).group(1)
    chars = random.SystemRandom().choices(string.ascii_letters + string.digits, k=32)
    token = ''.join(chars)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
