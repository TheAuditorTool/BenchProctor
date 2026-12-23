# SPDX-License-Identifier: Apache-2.0
import shutil
import re
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("build_receipt", __name__)


def build_receipt():
    wording = request.get_data(as_text=True)
    wording = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': wording})['value']
    kind = 'json' if str(wording).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            parcel = str(wording).strip()
        case _:
            parcel = str(wording)
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", parcel):
        return jsonify({'error': 'forbidden'}), 400
    shutil.copy('/var/app/data/' + str(parcel), '/var/app/exports/')
    return jsonify({"result": "success"})


bp.post("/build_receipt")(build_receipt)
