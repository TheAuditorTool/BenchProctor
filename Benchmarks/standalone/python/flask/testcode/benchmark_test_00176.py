# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, redirect
from flask import request
from pydantic import create_model


bp = Blueprint("lock_vouchers", __name__)


@bp.post("/lock", endpoint="vouchers_lock")
def lock_vouchers():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    data = f'{json_value!s}'
    section = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    data = section.get(str(data), '/')
    return redirect(str(data))
