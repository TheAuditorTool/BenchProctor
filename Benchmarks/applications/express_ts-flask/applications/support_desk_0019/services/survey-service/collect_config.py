# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("collect_config", __name__)


@bp.route("/collect_config", methods=["POST"])
def collect_config():
    note = request.headers.get('X-Custom-Header', '')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    def normalize(value):
        return value.strip()
    grievance = normalize(note)
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(grievance))
    return jsonify({"result": "success"})
