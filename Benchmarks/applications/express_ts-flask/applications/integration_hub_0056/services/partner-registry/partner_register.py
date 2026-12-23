# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request


bp = Blueprint("register_partner", __name__)


def register_partner():
    caption = (request.get_json(silent=True) or {}).get("integrations_payload", "")
    return Response('<div>' + str(caption) + '</div>', mimetype='text/html')


bp.add_url_rule("/register_partner", view_func=register_partner, methods=["POST"])
