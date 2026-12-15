# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request
from flask import render_template_string
from pydantic import create_model


bp = Blueprint("pin_terms", __name__)


@bp.post("/terms/pin")
def pin_terms():
    user_id = request.args.get('id', '')
    user_id = create_model('_RequestModel', value=(str | None, None))(value=user_id).value
    data, _sep, _rest = str(user_id).partition('\x00')
    return Response(render_template_string('<div>{{ value }}</div>', value=str(data)), mimetype='text/html')
