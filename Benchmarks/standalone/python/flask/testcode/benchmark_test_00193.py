# SPDX-License-Identifier: Apache-2.0
from Crypto.Hash import MD4
from flask import Blueprint, request, jsonify
from app_runtime import db


bp = Blueprint("plan_shifts", __name__)


@bp.post("/shifts/plan")
def plan_shifts():
    panel = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:plan_shifts',)) or {'value': ''})['value']
    draft_part = 'json' if str(panel).lstrip().startswith('{') else 'text'
    match draft_part:
        case 'json':
            data = str(panel).strip()
        case _:
            data = str(panel)
    digest = MD4.new(str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200


@bp.post("/shifts/plan/draft")
def store_plan_shifts():
    heading = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:plan_shifts', heading))
    return jsonify({'saved': True}), 200
