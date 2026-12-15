# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, abort
from flask import redirect
from flask import request
from pydantic import create_model


bp = Blueprint("review_carriers", __name__)


@bp.post("/review", endpoint="carriers_review")
def review_carriers():
    cookie_value = request.cookies.get('session_token', '')
    cookie_value = create_model('_RequestModel', value=(str | None, None))(value=cookie_value).value
    data = ','.join(map(str.strip, str(cookie_value).split(',')))
    abort(redirect(str(data)))
