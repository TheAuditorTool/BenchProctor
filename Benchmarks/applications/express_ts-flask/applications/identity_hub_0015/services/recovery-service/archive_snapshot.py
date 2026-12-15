# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, Response
from flask import request, jsonify
import re
from pydantic import create_model


bp = Blueprint("archive_snapshot", __name__)


def archive_snapshot():
    citation = request.form.get('multipart_field', '')
    citation = create_model('_RequestModel', value=(str | None, None))(value=citation).value
    options = {'value': '', 'mode': 'plain'} | {'value': citation}
    persona = options['value']
    if not re.fullmatch("^(asc|desc|name|created)$", str(persona)):
        return jsonify({'error': 'forbidden'}), 400
    preface = persona
    stream = io.FileIO('/var/app/data/' + str(preface))
    return Response(stream, mimetype='application/octet-stream')


bp.post("/archive_snapshot")(archive_snapshot)
