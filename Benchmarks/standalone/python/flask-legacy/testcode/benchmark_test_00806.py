# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from app_runtime import db


bp = Blueprint("rate_campaigns", __name__)


@bp.post("/campaigns/rate")
def rate_campaigns():
    upload_text = request.files['upload'].read().decode('utf-8', 'ignore')
    data = '%s' % (upload_text,)
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    return jsonify({'record': dict(record) if record else None}), 200
