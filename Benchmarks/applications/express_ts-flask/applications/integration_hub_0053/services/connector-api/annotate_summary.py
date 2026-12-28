# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint
from app_runtime import db


bp = Blueprint("annotate_summary", __name__)


@bp.route("/annotate_summary", methods=["POST"])
def annotate_summary():
    wording = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    kind = 'json' if str(wording).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            handshake = str(wording).strip()
        case _:
            handshake = str(wording)
    with open('/var/app/data/' + str(handshake), 'r') as fh:
        content = fh.read()
    return content
