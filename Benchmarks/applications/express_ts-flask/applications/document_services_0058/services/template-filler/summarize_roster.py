# SPDX-License-Identifier: Apache-2.0
import base64
from flask import Blueprint, Response
from flask import render_template_string
from app_runtime import db


bp = Blueprint("summarize_roster", __name__)


@bp.route("/summarize_roster", methods=["POST"])
def summarize_roster():
    heading = db.fetch_one('SELECT name FROM users LIMIT 1')
    addendum = base64.b64decode(heading).decode('utf-8', 'ignore')
    resp = Response(mimetype='text/html')
    resp.stream.write(render_template_string('<div>{{ value }}</div>', value=str(addendum)))
    return resp
