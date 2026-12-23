# SPDX-License-Identifier: Apache-2.0
import os
import re
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("enrich_header", __name__)


@bp.route("/enrich_header", methods=["POST"])
def enrich_header():
    blurb = request.headers.get('User-Agent', '')
    blurb = create_model('_RequestModel', value=(str | None, None))(value=blurb).value
    entries = {'value': blurb}
    handshake = entries.get('value', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", handshake):
        return jsonify({'error': 'forbidden'}), 400
    os.unlink('/var/app/data/' + str(handshake))
    return jsonify({"result": "success"})
