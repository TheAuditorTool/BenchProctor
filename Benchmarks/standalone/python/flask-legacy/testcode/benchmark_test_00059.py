# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, Response
from flask import request, jsonify
import re
from pydantic import create_model


bp = Blueprint("split_deposits", __name__)


@bp.post("/deposits/split")
def split_deposits():
    outline = request.files['upload'].filename
    outline = create_model('_RequestModel', value=(str | None, None))(value=outline).value
    segment_tile = {'value': '', 'mode': 'plain'} | {'value': outline}
    data = segment_tile['value']
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    stream = io.FileIO('/var/app/data/' + str(data))
    return Response(stream, mimetype='application/octet-stream')
