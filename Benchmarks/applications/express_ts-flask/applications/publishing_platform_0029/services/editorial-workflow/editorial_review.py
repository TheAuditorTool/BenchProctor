# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request


bp = Blueprint("review_editorial", __name__)


def review_editorial():
    headline = (request.get_json(silent=True) or {}).get("publishing_payload", "")
    return Response('<div>' + str(headline) + '</div>', mimetype='text/html')


bp.post("/review_editorial")(review_editorial)
