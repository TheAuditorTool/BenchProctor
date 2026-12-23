# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, Response
from flask import request, jsonify
import re
from pydantic import create_model


bp = Blueprint("collect_receipt", __name__)


@bp.post("/collect_receipt")
def collect_receipt():
    phrase = request.headers.get('User-Agent', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    dossier = str(phrase).replace('\x00', '')
    if not re.fullmatch("^(asc|desc|name|created)$", str(dossier)):
        return jsonify({'error': 'forbidden'}), 400
    stream = io.FileIO('/var/app/data/' + str(dossier))
    return Response(stream, mimetype='application/octet-stream')
