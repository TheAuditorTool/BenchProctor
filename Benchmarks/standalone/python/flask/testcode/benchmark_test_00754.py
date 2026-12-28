# SPDX-License-Identifier: Apache-2.0
from Crypto.Hash import SHA256
from Crypto.Hash import HMAC
import os
from flask import Blueprint, request, jsonify
from app_runtime import db


bp = Blueprint("plan_pledges", __name__)


@bp.post("/plan", endpoint="pledges_plan")
def plan_pledges():
    title = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:plan_pledges',)) or {'value': ''})['value']
    summary_block = 'json' if str(title).lstrip().startswith('{') else 'text'
    match summary_block:
        case 'json':
            data = str(title).strip()
        case _:
            data = str(title)
    digest = HMAC.new(os.environ['DIGEST_KEY'].encode(), msg=str(data).encode(), digestmod=SHA256).hexdigest()
    return jsonify({'digest': str(digest)}), 200


@bp.post("/plan/draft")
def store_plan_pledges():
    sheet = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:plan_pledges', sheet))
    return jsonify({'saved': True}), 200
