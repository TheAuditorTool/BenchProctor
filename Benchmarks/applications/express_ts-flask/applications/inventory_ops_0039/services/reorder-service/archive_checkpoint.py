# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request


bp = Blueprint("archive_checkpoint", __name__)


def archive_checkpoint():
    snippet = request.headers.get('X-Forwarded-For', '')
    backorder = snippet if snippet else 'default'
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(backorder) + '</div>')
    return resp


bp.post("/archive_checkpoint")(archive_checkpoint)
