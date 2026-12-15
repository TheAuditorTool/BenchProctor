# SPDX-License-Identifier: Apache-2.0
import jwt
from flask import Blueprint, jsonify
from pydantic import create_model
import contextvars


_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

bp = Blueprint("reconcile_balances", __name__)


@bp.post("/balances/reconcile/<path:path_param>")
def reconcile_balances(path_param):
    path_value = path_param
    path_value = create_model('_RequestModel', value=(str | None, None))(value=path_value).value
    _request_value.set(path_value)
    data = _request_value.get()
    token = jwt.decode_complete(str(data), options={'verify_signature': False})
    claims = token['payload']
    return jsonify({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
