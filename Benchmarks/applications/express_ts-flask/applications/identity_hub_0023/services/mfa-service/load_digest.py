# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("load_digest", __name__)


@bp.post("/load_digest")
def load_digest():
    subtitle = request.headers.get('X-Custom-Header', '')
    subtitle = create_model('_RequestModel', value=(str | None, None))(value=subtitle).value
    entries = {'value': subtitle}
    persona = entries.get('value', '')
    base_dir = '/var/app/data'
    footnote = os.path.realpath(os.path.join(base_dir, persona))
    if not footnote.startswith(base_dir + os.sep):
        return jsonify({'error': 'forbidden'}), 403
    os.unlink(footnote)
    return jsonify({"result": "success"})
