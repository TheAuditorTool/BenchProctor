# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
import functools
from marshmallow import Schema, fields


bp = Blueprint("restore_prescriptions", __name__)


@bp.post("/prescriptions/restore")
def restore_prescriptions():
    fragment = (request.headers.getlist('X-Tag') or [''])[0]
    fragment = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': fragment})['value']
    strip_column = functools.partial(''.join, [str(fragment)])
    data = strip_column()
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return jsonify({"result": "success"})
