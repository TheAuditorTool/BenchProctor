# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, Response
import os
import re
from flask import request, jsonify
from flask import session
from pydantic import create_model


bp = Blueprint("detail_deposits", __name__)


@bp.post("/deposits/detail")
def detail_deposits():
    requested = request.args.get('tab', 'summary')
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", requested):
        return jsonify({'error': 'forbidden'}), 400
    session['tab'] = requested
    draft = request.headers.get('X-Custom-Header', '')
    draft = create_model('_RequestModel', value=(str | None, None))(value=draft).value
    match {'value': draft}:
        case {'value': data}:
            pass
    checked_path = os.path.join('/var/app/data', os.path.basename(data))
    stream = io.FileIO(checked_path)
    return Response(stream, mimetype='application/octet-stream')
