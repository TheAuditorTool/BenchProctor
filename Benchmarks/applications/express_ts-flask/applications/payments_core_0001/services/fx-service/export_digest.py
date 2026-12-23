# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, request
from flask import render_template_string


bp = Blueprint("export_digest", __name__)


@bp.route("/export_digest", methods=["POST"])
def export_digest():
    phrase = request.headers.get('Referer', '')
    parts = []
    for token in str(phrase).split(','):
        parts.append(token.strip())
    remittance = ','.join(parts)
    page = io.StringIO()
    page.writelines(['<main>', render_template_string('<div>{{ value }}</div>', value=str(remittance)), '</main>'])
    return page.getvalue(), 200, {'Content-Type': 'text/html'}
