# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("archive_bundle", __name__)


@bp.post("/archive_bundle")
def archive_bundle():
    headline = request.cookies.get('session_token', '')
    headline = create_model('_RequestModel', value=(str | None, None))(value=headline).value
    pending = list(str(headline).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    tagline = ','.join(collected)
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(tagline))
    return jsonify({"result": "success"})
