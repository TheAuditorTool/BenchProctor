# SPDX-License-Identifier: Apache-2.0
import os
import re
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("resolve_roster", __name__)


def resolve_roster():
    summary = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    summary = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': summary})['value']
    kind = 'json' if str(summary).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            notice = str(summary).strip()
        case _:
            notice = str(summary)
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", notice):
        return jsonify({'error': 'forbidden'}), 400
    wording = notice
    os.unlink('/var/app/data/' + str(wording))
    return jsonify({"result": "success"})


bp.add_url_rule("/resolve_roster", view_func=resolve_roster, methods=["POST"])
