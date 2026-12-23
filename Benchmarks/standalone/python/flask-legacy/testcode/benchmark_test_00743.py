# SPDX-License-Identifier: Apache-2.0
import ldap
import re
from flask import Blueprint, request, jsonify
import os
from pydantic import create_model
import contextvars


variant_field: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

bp = Blueprint("cancel_purchases", __name__)


@bp.post("/cancel", endpoint="purchases_cancel")
def cancel_purchases():
    snapshot = request.cookies.get('session_token', '')
    snapshot = create_model('_RequestModel', value=(str | None, None))(value=snapshot).value
    variant_field.set(snapshot)
    data = variant_field.get()
    if not re.fullmatch("^[a-zA-Z0-9 _.#%()*,=|\\\\\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return jsonify({"result": "success"})
