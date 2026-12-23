# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request


bp = Blueprint("load_profile", __name__)


def load_profile():
    synopsis = request.get_data(as_text=True)
    parts = []
    for token in str(synopsis).split(','):
        parts.append(token.strip())
    handshake = ','.join(parts)
    return Response('<div>' + str(handshake) + '</div>', mimetype='text/html')


bp.add_url_rule("/load_profile", view_func=load_profile, methods=["POST"])
