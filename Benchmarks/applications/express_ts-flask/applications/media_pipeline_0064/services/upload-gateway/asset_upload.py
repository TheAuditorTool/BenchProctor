# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request


bp = Blueprint("upload_asset", __name__)


@bp.route("/upload_asset", methods=["POST"])
def upload_asset():
    snippet = (request.get_json(silent=True) or {}).get("media_payload", "")
    with open('/var/app/data/' + str(snippet), 'r') as fh:
        content = fh.read()
    return content
