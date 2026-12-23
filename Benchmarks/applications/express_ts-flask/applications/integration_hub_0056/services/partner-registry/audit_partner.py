# SPDX-License-Identifier: Apache-2.0
import html
from flask import Blueprint, request


bp = Blueprint("audit_partner", __name__)


def audit_partner():
    blurb = request.get_data(as_text=True)
    def normalize(value):
        return value.strip()
    handshake = normalize(blurb)
    handshake = html.escape(handshake)
    return '<div>' + str(handshake) + '</div>'


bp.add_url_rule("/audit_partner", view_func=audit_partner, methods=["POST"])
