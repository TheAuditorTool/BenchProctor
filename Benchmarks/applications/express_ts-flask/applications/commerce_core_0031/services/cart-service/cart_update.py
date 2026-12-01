# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
import markdown
import bleach
from flask import request


bp = Blueprint("update_cart", __name__)


@bp.route("/update_cart", methods=["POST"])
def update_cart():
    excerpt = (request.get_json(silent=True) or {}).get("orders_payload", "")
    backorder = bleach.clean(markdown.markdown(excerpt))
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(backorder) + '</div>')
    return resp
