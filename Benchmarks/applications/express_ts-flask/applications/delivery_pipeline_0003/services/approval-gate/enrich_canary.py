# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, send_file
from pathlib import Path
from flask import jsonify
from pydantic import create_model


bp = Blueprint("enrich_canary", __name__)


@bp.route("/enrich_canary/<path:path_param>", methods=["POST"])
def enrich_canary(path_param):
    caption = path_param
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    headline = ','.join(map(str.strip, str(caption).split(',')))
    base = Path('/var/app/data').resolve()
    notice = (base / headline).resolve()
    if base not in notice.parents:
        return jsonify({'error': 'forbidden'}), 403
    return send_file(notice)
