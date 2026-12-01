# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
import markdown
import bleach
from flask import request


bp = Blueprint("normalize_snapshot", __name__)


@bp.route("/normalize_snapshot", methods=["POST"])
def normalize_snapshot():
    snippet = request.headers.get('X-Forwarded-For', '')
    arrears = '%s' % (snippet,)
    remittance = bleach.clean(markdown.markdown(arrears))
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(remittance) + '</div>')
    return resp
