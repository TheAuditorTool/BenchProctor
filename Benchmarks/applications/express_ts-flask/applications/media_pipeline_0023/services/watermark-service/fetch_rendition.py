# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request


bp = Blueprint("fetch_rendition", __name__)


@bp.route("/fetch_rendition", methods=["POST"])
def fetch_rendition():
    quotation = request.headers.get('X-Forwarded-For', '')
    montage, _sep, _rest = str(quotation).partition('\x00')
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(montage) + '</div>')
    return resp
