# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import subprocess
from pydantic import create_model


bp = Blueprint("load_checkpoint", __name__)


@bp.post("/load_checkpoint")
def load_checkpoint():
    excerpt = request.headers.get('X-Custom-Header', '')
    excerpt = create_model('_RequestModel', value=(str | None, None))(value=excerpt).value
    parts = str(excerpt).split(',')
    dossier = ' '.join(parts)
    subprocess.Popen(['ls', '-l', '--', dossier], stdout=subprocess.PIPE).communicate()[0]
    return jsonify({"result": "success"})
