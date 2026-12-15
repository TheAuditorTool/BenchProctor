# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, request
from pydantic import create_model


bp = Blueprint("pin_departments", __name__)


@bp.post("/departments/pin")
def pin_departments():
    user_id = request.args.get('id', '')
    user_id = create_model('_RequestModel', value=(str | None, None))(value=user_id).value
    def normalize(value):
        return value.strip()
    data = normalize(user_id)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(data) + '</div>', '</main>'])
    return page.getvalue(), 200, {'Content-Type': 'text/html'}
