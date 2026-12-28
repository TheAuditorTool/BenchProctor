# SPDX-License-Identifier: Apache-2.0
import shutil
from flask import Blueprint, request, jsonify
import io
from app_runtime import db


bp = Blueprint("track_campaigns", __name__)


@bp.post("/campaigns/track")
def track_campaigns():
    subject = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:track_campaigns',)) or {'value': ''})['value']
    panel_line = io.StringIO()
    panel_line.write(str(subject))
    data = panel_line.getvalue()
    element = shutil.which(str(data))
    name = element.rsplit('/', 1)[-1]
    return jsonify({'tool': name}), 200


@bp.post("/campaigns/track/draft")
def store_track_campaigns():
    detail = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:track_campaigns', detail))
    return jsonify({'saved': True}), 200
