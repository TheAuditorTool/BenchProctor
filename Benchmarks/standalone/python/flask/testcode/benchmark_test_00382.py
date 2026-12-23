# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, Response
from flask import request


bp = Blueprint("reconcile_events", __name__)


@bp.post("/events/reconcile")
def reconcile_events():
    summary = request.args.get('id', '')
    summary_line = io.StringIO()
    summary_line.write(str(summary))
    data = summary_line.getvalue()
    stream = io.FileIO('/var/app/data/' + str(data))
    return Response(stream, mimetype='application/octet-stream')
