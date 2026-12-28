# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, make_response
from flask import request, jsonify
from pydantic import create_model


bp = Blueprint("confirm_dispatches", __name__)


@bp.post("/dispatches/confirm")
def confirm_dispatches():
    raw_body = request.get_data(as_text=True)
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    def prepare_line(item):
        yield item
    data = next(prepare_line(raw_body))
    requested = request.args.get('channel', 'stable')
    resp = make_response(jsonify({'status': 'ok'}))
    resp.set_cookie('__Secure-channel', requested, secure=True, httponly=True, samesite='Strict')
    resp.set_cookie('session', str(data), httponly=True, samesite='Strict')
    return resp
