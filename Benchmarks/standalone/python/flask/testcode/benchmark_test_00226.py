# SPDX-License-Identifier: Apache-2.0
import html
from flask import Blueprint, request
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("unlock_plans", __name__)


@bp.post("/unlock", endpoint="plans_unlock")
def unlock_plans():
    upload_name = request.files['upload'].filename
    upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
    reader = make_reader(upload_name)
    data = reader()
    page = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(data), quote=True) + '">'
    return page, 200, {'Content-Type': 'text/html'}
