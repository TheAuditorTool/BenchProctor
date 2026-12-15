# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, Response
from flask import request, jsonify
import re
from marshmallow import Schema, fields


bp = Blueprint("confirm_dispatches", __name__)


@bp.post("/dispatches/confirm")
def confirm_dispatches():
    xml_value = request.get_data(as_text=True)
    xml_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': xml_value})['value']
    kind = 'json' if str(xml_value).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            data = str(xml_value).strip()
        case _:
            data = str(xml_value)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    stream = io.FileIO('/var/app/data/' + str(processed))
    return Response(stream, mimetype='application/octet-stream')
