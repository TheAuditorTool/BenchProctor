# SPDX-License-Identifier: Apache-2.0
import os
import re
from flask import Blueprint, request, jsonify


bp = Blueprint("enrich_manifest", __name__)


@bp.route("/enrich_manifest", methods=["POST"])
def enrich_manifest():
    caption = request.headers.get('Host', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", caption):
        return jsonify({'error': 'forbidden'}), 400
    note = caption
    os.unlink('/var/app/data/' + str(note))
    return jsonify({"result": "success"})
