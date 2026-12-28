# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
import re
from pydantic import create_model


bp = Blueprint("rotate_record", __name__)


@bp.route("/rotate_record", methods=["POST"])
def rotate_record():
    transcript = request.headers.get('Referer', '')
    transcript = create_model('_RequestModel', value=(str | None, None))(value=transcript).value
    backorder = str(transcript).replace('\x00', '')
    if not re.fullmatch("^(asc|desc|name|created)$", str(backorder)):
        return jsonify({'error': 'forbidden'}), 400
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(backorder))
    return jsonify({"result": "success"})
