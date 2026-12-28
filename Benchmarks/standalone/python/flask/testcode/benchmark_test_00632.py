# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, Response
from pydantic import create_model


bp = Blueprint("publish_dispatches", __name__)


@bp.post("/dispatches/publish/<path:path_param>")
def publish_dispatches(path_param):
    card = path_param
    card = create_model('_RequestModel', value=(str | None, None))(value=card).value
    data = str(card).replace('\x00', '')
    cell_strip = io.FileIO('/var/app/data/' + str(data))
    return Response(cell_strip, mimetype='application/octet-stream')
