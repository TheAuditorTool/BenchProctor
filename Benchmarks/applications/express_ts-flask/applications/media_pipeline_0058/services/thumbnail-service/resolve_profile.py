# SPDX-License-Identifier: Apache-2.0
import os
from pathlib import Path
from flask import Blueprint, request, jsonify


bp = Blueprint("resolve_profile", __name__)


@bp.route("/resolve_profile", methods=["POST"])
def resolve_profile():
    memo = (request.headers.getlist('X-Tag') or [''])[0]
    if memo:
        rendition = memo
    else:
        rendition = ''
    base = Path('/var/app/data').resolve()
    montage = (base / rendition).resolve()
    if base not in montage.parents:
        return jsonify({'error': 'forbidden'}), 403
    os.unlink(montage)
    return jsonify({"result": "success"})
