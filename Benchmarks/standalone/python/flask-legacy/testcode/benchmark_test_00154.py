# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, make_response
from flask import request, jsonify
from pydantic import create_model


bp = Blueprint("show_proposals", __name__)


@bp.post("/proposals/show")
def show_proposals():
    raw_body = request.get_data(as_text=True)
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    data = ' '.join(str(raw_body).split())
    resp = make_response(jsonify({'status': 'ok'}))
    resp.set_cookie('session', str(data), httponly=True, samesite='Strict')
    return resp
