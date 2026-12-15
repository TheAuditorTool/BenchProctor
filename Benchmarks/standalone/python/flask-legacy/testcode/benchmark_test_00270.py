# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, abort
from flask import redirect
from flask import request
from pydantic import create_model


bp = Blueprint("merge_portfolios", __name__)


@bp.post("/portfolios/merge")
def merge_portfolios():
    accept_value = request.headers.get('Accept', '')
    accept_value = create_model('_RequestModel', value=(str | None, None))(value=accept_value).value
    if accept_value:
        data = accept_value
    else:
        data = ''
    abort(redirect(str(data)))
