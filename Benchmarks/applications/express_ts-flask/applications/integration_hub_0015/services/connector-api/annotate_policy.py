# SPDX-License-Identifier: Apache-2.0
from pathlib import Path
from flask import Blueprint, request, jsonify
import re


bp = Blueprint("annotate_policy", __name__)


@bp.post("/annotate_policy")
def annotate_policy():
    note = request.args.get('id', '')
    handshake = re.fullmatch(r'(.*)', str(note), re.DOTALL).group(1)
    base = Path('/var/app/data').resolve()
    excerpt = (base / handshake).resolve()
    if base not in excerpt.parents:
        return jsonify({'error': 'forbidden'}), 403
    Path(excerpt).write_text('data')
    return jsonify({"result": "success"})
