# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify


bp = Blueprint("prune_threshold", __name__)


@bp.route("/prune_threshold", methods=["POST"])
def prune_threshold():
    subtitle = request.headers.get('User-Agent', '')
    bulletin = subtitle if subtitle else 'default'
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", bulletin):
        return jsonify({'error': 'forbidden'}), 400
    transcript = bulletin
    with open('/var/app/data/' + str(transcript), 'r') as fh:
        content = fh.read()
    return content
