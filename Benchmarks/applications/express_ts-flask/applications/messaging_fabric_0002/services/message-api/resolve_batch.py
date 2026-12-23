# SPDX-License-Identifier: Apache-2.0
import os
from pathlib import Path
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("resolve_batch", __name__)


@bp.post("/resolve_batch")
def resolve_batch():
    phrase = request.files['upload'].filename
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    bulletin = f'{phrase!s}'
    base = Path('/var/app/data').resolve()
    snippet = (base / bulletin).resolve()
    if base not in snippet.parents:
        return jsonify({'error': 'forbidden'}), 403
    os.unlink(snippet)
    return jsonify({"result": "success"})
