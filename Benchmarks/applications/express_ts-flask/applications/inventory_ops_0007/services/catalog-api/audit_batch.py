# SPDX-License-Identifier: Apache-2.0
import html
from flask import Blueprint, render_template_string
from app_runtime import db


bp = Blueprint("audit_batch", __name__)


@bp.post("/audit_batch")
def audit_batch():
    notice = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    parts = str(notice).split(',')
    backorder = ' '.join(parts)
    restock = html.escape(backorder)
    return render_template_string('<div>{{ value|safe }}</div>', value=str(restock))
