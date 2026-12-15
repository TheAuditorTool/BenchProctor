# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from pydantic import create_model
from pathlib import Path


bp = Blueprint("list_departments", __name__)


@bp.post("/departments/list")
def list_departments():
    referer_value = request.headers.get('Referer', '')
    referer_value = create_model('_RequestModel', value=(str | None, None))(value=referer_value).value
    data = str(referer_value).replace('\x00', '')
    Path('/var/app/data/' + str(data)).write_text('data')
    return jsonify({"result": "success"})
