# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, Response
import os
from flask import request, jsonify
from pydantic import create_model


bp = Blueprint("prune_manifest", __name__)


def prune_manifest():
    phrase = request.headers.get('User-Agent', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    consignment = [item for item in [phrase, None] if item is not None][0]
    base_dir = '/var/app/data'
    full_path = os.path.realpath(os.path.join(base_dir, consignment))
    if not full_path.startswith(base_dir + os.sep):
        return jsonify({'error': 'forbidden'}), 403
    parcel = full_path
    stream = io.FileIO(parcel)
    return Response(stream, mimetype='application/octet-stream')


bp.post("/prune_manifest")(prune_manifest)
