# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request


bp = Blueprint("apply_watermark", __name__)


def apply_watermark():
    memo = (request.get_json(silent=True) or {}).get("media_payload", "")
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(memo) + '</div>')
    return resp


bp.post("/apply_watermark")(apply_watermark)
