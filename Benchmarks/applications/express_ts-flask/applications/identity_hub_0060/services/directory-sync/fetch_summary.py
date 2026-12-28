# SPDX-License-Identifier: Apache-2.0
import shutil
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("fetch_summary", __name__)


@bp.route("/fetch_summary", methods=["POST"])
def fetch_summary():
    paragraph = request.cookies.get('session_token', '')
    paragraph = create_model('_RequestModel', value=(str | None, None))(value=paragraph).value
    persona = ','.join(map(str.strip, str(paragraph).split(',')))
    shutil.copy('/var/app/data/' + str(persona), '/var/app/exports/')
    return jsonify({"result": "success"})
