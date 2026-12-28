# SPDX-License-Identifier: Apache-2.0
import json
from markupsafe import Markup
import bleach
from flask import Blueprint, render_template_string
from app_runtime import db


bp = Blueprint("audit_summary", __name__)


@bp.route("/audit_summary", methods=["POST"])
def audit_summary():
    wording = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    handshake = json.loads(wording).get('value', '')
    handshake = bleach.clean(handshake)
    content = Markup('<div>' + str(handshake) + '</div>')
    return render_template_string('<section>{{ content }}</section>', content=content)
