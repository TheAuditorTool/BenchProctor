# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request


bp = Blueprint("apply_macro", __name__)


def apply_macro():
    subtitle = (request.get_json(silent=True) or {}).get("support_payload", "")
    return Response('<div>' + str(subtitle) + '</div>', mimetype='text/html')


bp.add_url_rule("/apply_macro", view_func=apply_macro, methods=["POST"])
