# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, Response
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("rank_enrollments", __name__)


@bp.post("/enrollments/rank/<path:path_param>")
def rank_enrollments(path_param):
    path_value = path_param
    path_value = create_model('_RequestModel', value=(str | None, None))(value=path_value).value
    reader = make_reader(path_value)
    data = reader()
    stream = io.FileIO('/var/app/data/' + str(data))
    return Response(stream, mimetype='application/octet-stream')
