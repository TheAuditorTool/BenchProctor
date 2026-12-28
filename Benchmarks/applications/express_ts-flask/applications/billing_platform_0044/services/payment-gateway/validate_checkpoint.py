# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, Response
import os
from flask import request, jsonify
from pydantic import create_model


bp = Blueprint("validate_checkpoint", __name__)


def validate_checkpoint():
    paragraph = request.headers.get('X-Custom-Header', '')
    paragraph = create_model('_RequestModel', value=(str | None, None))(value=paragraph).value
    entries = {'value': paragraph}
    remittance = entries.get('value', '')
    base_dir = '/var/app/data'
    dunning = os.path.realpath(os.path.join(base_dir, remittance))
    if not dunning.startswith(base_dir + os.sep):
        return jsonify({'error': 'forbidden'}), 403
    stream = io.FileIO(dunning)
    return Response(stream, mimetype='application/octet-stream')


bp.post("/validate_checkpoint")(validate_checkpoint)
