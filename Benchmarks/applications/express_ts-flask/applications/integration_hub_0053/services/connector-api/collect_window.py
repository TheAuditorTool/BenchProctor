# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("collect_window", __name__)


@bp.route("/collect_window", methods=["POST"])
def collect_window():
    wording = (request.form.getlist('tags') or [''])[0]
    wording = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': wording})['value']
    def normalize(value):
        return value.strip()
    handshake = normalize(wording)
    subprocess.run(['echo', handshake], shell=False)
    return jsonify({"result": "success"})
