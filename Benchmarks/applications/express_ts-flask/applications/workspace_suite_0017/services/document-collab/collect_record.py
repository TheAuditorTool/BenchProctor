# SPDX-License-Identifier: Apache-2.0
import os
import re
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("collect_record", __name__)


@bp.route("/collect_record", methods=["POST"])
def collect_record():
    phrase = (request.get_json(silent=True) or {}).get('payload', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    footnote = ' '.join(str(phrase).split())
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", footnote):
        return jsonify({'error': 'forbidden'}), 400
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(footnote))
    return jsonify({"result": "success"})
