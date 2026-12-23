# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, Response
from flask import request, jsonify
import re


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("build_threshold", __name__)


@bp.post("/build_threshold")
def build_threshold():
    footnote = request.get_data(as_text=True)
    reader = make_reader(footnote)
    consignment = reader()
    if not re.fullmatch("^(asc|desc|name|created)$", str(consignment)):
        return jsonify({'error': 'forbidden'}), 400
    stream = io.FileIO('/var/app/data/' + str(consignment))
    return Response(stream, mimetype='application/octet-stream')
