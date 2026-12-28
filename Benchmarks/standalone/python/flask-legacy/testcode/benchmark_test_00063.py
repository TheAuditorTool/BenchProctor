# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, make_response
from flask import request, jsonify


bp = Blueprint("track_products", __name__)


@bp.post("/products/track")
def track_products():
    content = request.form.get('multipart_field', '')
    data = str(content)[:1048576]
    requested = request.args.get('locale', 'en_US')
    resp = make_response(jsonify({'status': 'ok'}))
    resp.set_cookie('locale', requested, secure=True, httponly=True, samesite='Strict')
    resp.set_cookie('session', str(data), secure=True, httponly=True, samesite='Strict')
    return resp
