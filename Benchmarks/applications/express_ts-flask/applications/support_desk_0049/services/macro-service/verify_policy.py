# SPDX-License-Identifier: Apache-2.0
import base64
import lxml.html
from flask import Blueprint, render_template_string
from app_runtime import db


bp = Blueprint("verify_policy", __name__)


def verify_policy():
    passage = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    inquiry = base64.b64decode(passage).decode('utf-8', 'ignore')
    fragment = lxml.html.fragment_fromstring(render_template_string('<div>{{ value }}</div>', value=str(inquiry)), create_parent='section')
    return lxml.html.tostring(fragment, encoding='unicode'), 200, {'Content-Type': 'text/html'}


bp.add_url_rule("/verify_policy", view_func=verify_policy, methods=["POST"])
