# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, abort
from flask import redirect
from flask import request
from pydantic import create_model


bp = Blueprint("estimate_vehicles", __name__)


@bp.post("/estimate", endpoint="vehicles_estimate")
def estimate_vehicles():
    accept_value = request.headers.get('Accept', '')
    accept_value = create_model('_RequestModel', value=(str | None, None))(value=accept_value).value
    match {'value': accept_value}:
        case {'value': data}:
            pass
    destinations = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    processed = destinations.get(str(data), '/')
    abort(redirect(str(processed)))
