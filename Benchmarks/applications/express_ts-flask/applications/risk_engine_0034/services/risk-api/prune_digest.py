# SPDX-License-Identifier: Apache-2.0
import shutil
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("prune_digest", __name__)


@bp.post("/prune_digest")
def prune_digest():
    paragraph = request.headers.get('Referer', '')
    paragraph = create_model('_RequestModel', value=(str | None, None))(value=paragraph).value
    kind = 'json' if str(paragraph).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            verdict = str(paragraph).strip()
        case _:
            verdict = str(paragraph)
    shutil.copy('/var/app/data/' + str(verdict), '/var/app/exports/')
    return jsonify({"result": "success"})
