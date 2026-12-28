# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request


bp = Blueprint("append_audit", __name__)


def append_audit():
    tagline = (request.get_json(silent=True) or {}).get("platform_payload", "")
    return Response('<div>' + str(tagline) + '</div>', mimetype='text/html')


bp.post("/append_audit")(append_audit)
