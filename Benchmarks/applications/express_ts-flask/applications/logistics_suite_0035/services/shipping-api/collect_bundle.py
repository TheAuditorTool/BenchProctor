# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, send_file
from flask import request, jsonify
import re


bp = Blueprint("collect_bundle", __name__)


@bp.post("/collect_bundle")
def collect_bundle():
    phrase = request.headers.get('Authorization', '')
    kind = 'json' if str(phrase).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            parcel = str(phrase).strip()
        case _:
            parcel = str(phrase)
    if not re.fullmatch("^(asc|desc|name|created)$", str(parcel)):
        return jsonify({'error': 'forbidden'}), 400
    return send_file('/var/app/data/' + str(parcel))
