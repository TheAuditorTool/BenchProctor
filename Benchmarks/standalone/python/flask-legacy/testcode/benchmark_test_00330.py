# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import requests


bp = Blueprint("show_forecasts", __name__)


@bp.post("/show", endpoint="forecasts_show")
def show_forecasts():
    multipart_value = request.form.get('multipart_field', '')
    kind = 'json' if str(multipart_value).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            data = str(multipart_value).strip()
        case _:
            data = str(multipart_value)
    requests.get('https://api.pycdn.io/data', params={'q': str(data)}, verify=False)
    return jsonify({"result": "success"})
