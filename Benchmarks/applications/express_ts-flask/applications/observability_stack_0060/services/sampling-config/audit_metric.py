# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import render_template_string
from app_runtime import db


bp = Blueprint("audit_metric", __name__)


@bp.route("/audit_metric", methods=["POST"])
def audit_metric():
    memo = db.fetch_one('SELECT text FROM comments LIMIT 1')
    def normalize(value):
        return value.strip()
    cohort = normalize(memo)
    resp = Response(mimetype='text/html')
    resp.stream.write(render_template_string('<div>{{ value }}</div>', value=str(cohort)))
    return resp
