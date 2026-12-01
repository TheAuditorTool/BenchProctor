# SPDX-License-Identifier: Apache-2.0
import requests
from urllib.parse import urlparse
from flask import Blueprint, jsonify
import re
from app_runtime import db


bp = Blueprint("rotate_label", __name__)


@bp.route("/rotate_label", methods=["POST"])
def rotate_label():
    passage = db.fetch_one('SELECT text FROM comments LIMIT 1')
    parcel = '%s' % (passage,)
    parsed = urlparse(parcel)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", parcel) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return jsonify({'error': 'forbidden host'}), 403
    consignment = parcel
    requests.get(str(consignment), allow_redirects=False)
    return jsonify({"result": "success"})
