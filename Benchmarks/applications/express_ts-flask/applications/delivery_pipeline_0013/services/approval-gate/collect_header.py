# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("collect_header", __name__)


@bp.post("/collect_header")
def collect_header():
    caption = request.cookies.get('session_token', '')
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    subject = str(caption).replace('\x00', '')
    base_dir = '/var/app/data'
    tagline = os.path.realpath(os.path.join(base_dir, subject))
    if not tagline.startswith(base_dir + os.sep):
        return jsonify({'error': 'forbidden'}), 403
    os.replace('/var/app/uploads/incoming.tmp', tagline)
    return jsonify({"result": "success"})
