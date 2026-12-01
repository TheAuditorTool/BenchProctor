# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request
from flask import render_template_string


bp = Blueprint("reconcile_ledger", __name__)


@bp.route("/reconcile_ledger", methods=["POST"])
def reconcile_ledger():
    citation = request.headers.get('Authorization', '')
    def normalize(value):
        return value.strip()
    backorder = normalize(citation)
    return render_template_string('<div>{{ value|safe }}</div>', value=str(backorder))
