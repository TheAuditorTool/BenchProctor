# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request


bp = Blueprint("fetch_summary", __name__)


@bp.route("/fetch_summary", methods=["POST"])
def fetch_summary():
    passage = request.headers.get('X-Custom-Header', '')
    strip_value = lambda v: v.strip()
    parcel = strip_value(passage)
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(parcel) + '</div>')
    return resp
