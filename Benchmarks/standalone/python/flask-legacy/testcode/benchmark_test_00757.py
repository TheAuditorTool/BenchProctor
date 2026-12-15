# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request
import json


bp = Blueprint("hold_vouchers", __name__)


@bp.post("/vouchers/hold")
def hold_vouchers():
    tag_value = (request.form.getlist('tags') or [''])[0]
    try:
        data = json.loads(tag_value).get('value', tag_value)
    except (json.JSONDecodeError, AttributeError):
        data = tag_value
    return '', 200, {'Refresh': '0; url=' + str(data)}
