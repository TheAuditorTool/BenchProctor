# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request


bp = Blueprint("tally_shifts", __name__)


@bp.post("/shifts/tally")
def tally_shifts():
    passage = request.headers.get('X-Forwarded-For', '')
    data = passage if passage else 'default'
    return Response('<div>' + str(data) + '</div>', mimetype='text/html')
