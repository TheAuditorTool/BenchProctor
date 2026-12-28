# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
import html
from flask import request


bp = Blueprint("archive_receipt", __name__)


@bp.post("/archive_receipt")
def archive_receipt():
    synopsis = (request.get_json(silent=True) or {}).get('payload', '')
    synopsis = html.escape(synopsis)
    return Response('<div>' + str(synopsis) + '</div>', mimetype='text/html')
