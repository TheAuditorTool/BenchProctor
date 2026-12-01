# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
import html
from flask import request


bp = Blueprint("prune_policy", __name__)


@bp.route("/prune_policy", methods=["POST"])
def prune_policy():
    memo = request.headers.get('X-Forwarded-For', '')
    parts = str(memo).split(',')
    bulletin = ' '.join(parts)
    passage = html.escape(bulletin)
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(passage) + '</div>')
    return resp
