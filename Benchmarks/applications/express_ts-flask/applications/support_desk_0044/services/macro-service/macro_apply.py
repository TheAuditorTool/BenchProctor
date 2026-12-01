# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request


bp = Blueprint("apply_macro", __name__)


@bp.route("/apply_macro", methods=["POST"])
def apply_macro():
    preface = (request.get_json(silent=True) or {}).get("support_payload", "")
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(preface) + '</div>')
    return resp
