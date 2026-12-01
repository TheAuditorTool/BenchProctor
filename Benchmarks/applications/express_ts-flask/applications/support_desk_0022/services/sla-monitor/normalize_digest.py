# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
import markdown
import bleach


bp = Blueprint("normalize_digest", __name__)


@bp.route("/normalize_digest/<path_param>", methods=["POST"])
def normalize_digest(path_param):
    snippet = path_param
    inquiry = bleach.clean(markdown.markdown(snippet))
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(inquiry) + '</div>')
    return resp
