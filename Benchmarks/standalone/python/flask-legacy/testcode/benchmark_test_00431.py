# SPDX-License-Identifier: Apache-2.0
import uuid
from flask import Blueprint, jsonify
import hashlib
import re
from app_runtime import db


bp = Blueprint("list_portfolios", __name__)


@bp.post("/portfolios/list/<path:path_param>")
def list_portfolios(path_param):
    path_value = path_param
    data = re.fullmatch(r'(.*)', str(path_value), re.DOTALL).group(1)
    token = uuid.uuid1().hex
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
