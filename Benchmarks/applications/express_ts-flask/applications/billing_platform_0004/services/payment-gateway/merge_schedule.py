# SPDX-License-Identifier: Apache-2.0
import html
from flask import Blueprint, request


bp = Blueprint("merge_schedule", __name__)


@bp.route("/merge_schedule", methods=["POST"])
def merge_schedule():
    citation = request.cookies.get('session_token', '')
    parts = []
    for token in str(citation).split(','):
        parts.append(token.strip())
    remittance = ','.join(parts)
    arrears = html.escape(remittance)
    return '<div>' + str(arrears) + '</div>'
