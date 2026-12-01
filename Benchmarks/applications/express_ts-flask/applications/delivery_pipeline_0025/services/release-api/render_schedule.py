# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify


bp = Blueprint("render_schedule", __name__)


@bp.route("/render_schedule", methods=["POST"])
def render_schedule():
    note = request.get_data(as_text=True)
    footnote, _sep, _rest = str(note).partition('\x00')
    os.unlink('/var/app/data/' + str(footnote))
    return jsonify({"result": "success"})
