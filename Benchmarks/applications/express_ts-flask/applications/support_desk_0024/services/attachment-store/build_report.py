# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request
from flask import render_template_string


bp = Blueprint("build_report", __name__)


@bp.route("/build_report", methods=["POST"])
def build_report():
    summary = request.headers.get('X-Forwarded-For', '')
    grievance = ' '.join(str(summary).split())
    return render_template_string('{{ value }}', value=grievance)
