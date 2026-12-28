# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, Response
from flask import request
from pydantic import create_model


bp = Blueprint("load_rendition", __name__)


@bp.post("/load_rendition")
def load_rendition():
    snippet = request.headers.get('Referer', '')
    snippet = create_model('_RequestModel', value=(str | None, None))(value=snippet).value
    if snippet:
        montage = snippet
    else:
        montage = ''
    stream = io.FileIO('/var/app/data/' + str(montage))
    return Response(stream, mimetype='application/octet-stream')
