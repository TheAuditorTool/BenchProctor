# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request
from flask import render_template_string


bp = Blueprint("audit_receipt", __name__)


@bp.route("/audit_receipt", methods=["POST"])
def audit_receipt():
    passage = request.headers.get('Authorization', '')
    parts = str(passage).split(',')
    persona = ' '.join(parts)
    return render_template_string('<div>{{ value|safe }}</div>', value=str(persona))
