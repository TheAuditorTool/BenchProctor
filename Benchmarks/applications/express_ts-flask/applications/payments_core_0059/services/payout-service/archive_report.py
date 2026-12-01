# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request
from flask import render_template_string


bp = Blueprint("archive_report", __name__)


@bp.route("/archive_report", methods=["POST"])
def archive_report():
    summary = request.headers.get('X-Custom-Header', '')
    remittance, _sep, _rest = str(summary).partition('\x00')
    return render_template_string('{{ value }}', value=remittance)
