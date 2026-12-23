# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, redirect
from flask import request
from pydantic import create_model


bp = Blueprint("pin_drivers", __name__)


@bp.post("/drivers/pin")
def pin_drivers():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    data = f'{json_value!s}'
    return redirect(str(data))
