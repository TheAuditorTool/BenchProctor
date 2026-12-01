# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request
from flask import render_template_string


bp = Blueprint("export_cart", __name__)


@bp.route("/export_cart", methods=["POST"])
def export_cart():
    transcript = request.get_data(as_text=True)
    resp = Response(mimetype='text/html')
    resp.stream.write(render_template_string('<div>{{ value }}</div>', value=str(transcript)))
    return resp
