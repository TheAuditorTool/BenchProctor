# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify


bp = Blueprint("publish_bundle", __name__)


@bp.route("/publish_bundle", methods=["POST"])
def publish_bundle():
    memo = request.headers.get('Accept', '')
    pending = list(str(memo).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    subject = ','.join(collected)
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", subject):
        return jsonify({'error': 'forbidden'}), 400
    with open('/var/app/data/' + str(subject), 'r') as fh:
        content = fh.read()
    return content
