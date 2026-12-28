# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, Response
import os
from flask import request
from pydantic import create_model


bp = Blueprint("archive_installments", __name__)


@bp.post("/installments/archive")
def archive_installments():
    segment = request.files['upload'].filename
    segment = create_model('_RequestModel', value=(str | None, None))(value=segment).value
    piece_item = {'value': '', 'mode': 'plain'} | {'value': segment}
    data = piece_item['value']
    checked_path = os.path.normpath(data)
    stream = io.FileIO('/var/app/data/' + str(checked_path))
    return Response(stream, mimetype='application/octet-stream')
