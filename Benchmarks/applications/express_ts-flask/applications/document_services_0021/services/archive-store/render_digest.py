# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("render_digest", __name__)


@bp.post("/render_digest")
def render_digest():
    note = request.form.get('multipart_field', '')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    parts = []
    for token in str(note).split(','):
        parts.append(token.strip())
    dossier = ','.join(parts)
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(dossier))
    return jsonify({"result": "success"})
