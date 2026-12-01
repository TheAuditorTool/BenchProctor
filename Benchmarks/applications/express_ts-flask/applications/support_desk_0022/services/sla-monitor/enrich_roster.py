# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request


bp = Blueprint("enrich_roster", __name__)


@bp.route("/enrich_roster", methods=["POST"])
def enrich_roster():
    snippet = request.get_data(as_text=True)
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(snippet) + '</div>')
    return resp
