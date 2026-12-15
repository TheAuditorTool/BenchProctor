# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, Response
from flask import request
from pydantic import create_model


bp = Blueprint("tally_departments", __name__)


@bp.post("/departments/tally")
def tally_departments():
    header_value = request.headers.get('X-Custom-Header', '')
    header_value = create_model('_RequestModel', value=(str | None, None))(value=header_value).value
    data = '%s' % (header_value,)
    stream = io.FileIO('/var/app/data/' + str(data))
    return Response(stream, mimetype='application/octet-stream')
