# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, current_app
from flask import request, jsonify


bp = Blueprint("detail_seasons", __name__)


@bp.post("/seasons/detail")
def detail_seasons():
    xml_value = request.get_data(as_text=True)
    if xml_value:
        data = xml_value
    else:
        data = ''
    current_app.config['ACTIVE_TENANT'] = str(data)
    return jsonify({"result": "success"})
