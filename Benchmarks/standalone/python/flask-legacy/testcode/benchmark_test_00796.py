# SPDX-License-Identifier: Apache-2.0
import ldap
from flask import Blueprint, request, jsonify
import os
from pydantic import Field, ValidationError, create_model
import contextvars


canvas_unit: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

bp = Blueprint("list_courses", __name__)


@bp.post("/list", endpoint="courses_list")
def list_courses():
    extent = request.cookies.get('session_token', '')
    extent = create_model('_RequestModel', value=(str | None, None))(value=extent).value
    canvas_unit.set(extent)
    data = canvas_unit.get()
    try:
        create_model('_InputModel', value=(str, Field(regex="^[a-zA-Z0-9 _.#%\\-]+\\Z")))(value=str(data))
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return jsonify({"result": "success"})
