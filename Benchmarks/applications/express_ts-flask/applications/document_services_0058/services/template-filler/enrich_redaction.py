# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request


bp = Blueprint("enrich_redaction", __name__)


@bp.route("/enrich_redaction", methods=["POST"])
def enrich_redaction():
    heading = request.args.get('id', '')
    addendum = bytes.fromhex(heading).decode('utf-8', 'ignore')
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(addendum) + '</div>')
    return resp
