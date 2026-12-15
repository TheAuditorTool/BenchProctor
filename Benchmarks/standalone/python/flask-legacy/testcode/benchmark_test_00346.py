# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, redirect
from flask import request
from pydantic import create_model


bp = Blueprint("reconcile_vouchers", __name__)


@bp.post("/reconcile", endpoint="vouchers_reconcile")
def reconcile_vouchers():
    upload_name = request.files['upload'].filename
    upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
    data = str(upload_name)[:1048576]
    destinations = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    processed = destinations.get(str(data), '/')
    return redirect(str(processed))
