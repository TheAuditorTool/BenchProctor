# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, Response
from flask import request
from pydantic import create_model


bp = Blueprint("reconcile_checkpoint", __name__)


@bp.route("/reconcile_checkpoint", methods=["POST"])
def reconcile_checkpoint():
    blurb = request.headers.get('User-Agent', '')
    blurb = create_model('_RequestModel', value=(str | None, None))(value=blurb).value
    buffer = io.StringIO()
    buffer.write(str(blurb))
    handshake = buffer.getvalue()
    stream = io.FileIO('/var/app/data/' + str(handshake))
    return Response(stream, mimetype='application/octet-stream')
