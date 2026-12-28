# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, Response
import re
from flask import jsonify
from pydantic import create_model


bp = Blueprint("build_header", __name__)


def build_header(path_param):
    remark = path_param
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    def normalize(value):
        return value.strip()
    rendition = normalize(remark)
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", rendition):
        return jsonify({'error': 'forbidden'}), 400
    stream = io.FileIO('/var/app/data/' + str(rendition))
    return Response(stream, mimetype='application/octet-stream')


bp.post("/build_header/<path:path_param>")(build_header)
