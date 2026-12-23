# SPDX-License-Identifier: Apache-2.0
import shutil
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("resolve_snapshot", __name__)


def resolve_snapshot():
    passage = request.headers.get('X-Custom-Header', '')
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    pending = list(str(passage).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    phrase = ','.join(collected)
    shutil.copy('/var/app/data/' + str(phrase), '/var/app/exports/')
    return jsonify({"result": "success"})


bp.post("/resolve_snapshot")(resolve_snapshot)
