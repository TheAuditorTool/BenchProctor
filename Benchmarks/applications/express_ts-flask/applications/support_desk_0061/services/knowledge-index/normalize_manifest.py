# SPDX-License-Identifier: Apache-2.0
import os
import re
from flask import Blueprint, request, jsonify


bp = Blueprint("normalize_manifest", __name__)


@bp.route("/normalize_manifest", methods=["POST"])
def normalize_manifest():
    preface = request.get_data(as_text=True)
    inquiry = ','.join(map(str.strip, str(preface).split(',')))
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", inquiry):
        return jsonify({'error': 'forbidden'}), 400
    os.unlink('/var/app/data/' + str(inquiry))
    return jsonify({"result": "success"})
