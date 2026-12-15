# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, abort
from flask import redirect
from flask import request
from pydantic import create_model


bp = Blueprint("confirm_inspections", __name__)


@bp.post("/inspections/confirm")
def confirm_inspections():
    upload_name = request.files['upload'].filename
    upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
    parts = []
    for token in str(upload_name).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    abort(redirect(str(data)))
