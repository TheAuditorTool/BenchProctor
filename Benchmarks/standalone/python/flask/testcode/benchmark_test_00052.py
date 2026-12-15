# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, redirect
from flask import request
from pydantic import create_model


bp = Blueprint("assign_warehouses", __name__)


@bp.post("/assign", endpoint="warehouses_assign")
def assign_warehouses():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    data = str(json_value).replace('\x00', '')
    return redirect(str(data))
