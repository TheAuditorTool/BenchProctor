# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
import bleach
from flask import request


bp = Blueprint("build_report", __name__)


@bp.route("/build_report", methods=["POST"])
def build_report():
    tagline = request.headers.get('User-Agent', '')
    def normalize(value):
        return value.strip()
    memo = normalize(tagline)
    note = bleach.clean(memo)
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(note) + '</div>')
    return resp
