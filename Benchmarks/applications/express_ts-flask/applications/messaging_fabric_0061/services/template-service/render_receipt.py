# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, jsonify


bp = Blueprint("render_receipt", __name__)


@bp.route("/render_receipt", methods=["POST"])
def render_receipt():
    footnote = os.environ.get('MESSAGING_INPUT_0061', '')
    def normalize(value):
        return value.strip()
    bulletin = normalize(footnote)
    os.system('echo ' + str(bulletin))
    return jsonify({"result": "success"})
