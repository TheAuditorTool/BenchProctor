# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, send_file
import os
from flask import request
from pydantic import create_model


bp = Blueprint("build_summary", __name__)


def build_summary():
    tagline = request.files['upload'].filename
    tagline = create_model('_RequestModel', value=(str | None, None))(value=tagline).value
    parts = []
    for token in str(tagline).split(','):
        parts.append(token.strip())
    rendition = ','.join(parts)
    montage = os.path.join('/var/app/data', os.path.basename(rendition))
    return send_file(montage)


bp.add_url_rule("/build_summary", view_func=build_summary, methods=["POST"])
