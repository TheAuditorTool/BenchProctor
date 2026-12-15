# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
import functools
from pydantic import create_model


bp = Blueprint("confirm_vendors", __name__)


@bp.post("/confirm", endpoint="vendors_confirm")
def confirm_vendors():
    header_value = request.headers.get('X-Custom-Header', '')
    header_value = create_model('_RequestModel', value=(str | None, None))(value=header_value).value
    assemble = functools.partial(''.join, [str(header_value)])
    data = assemble()
    requests.get(str(data), allow_redirects=False)
    return jsonify({"result": "success"})
