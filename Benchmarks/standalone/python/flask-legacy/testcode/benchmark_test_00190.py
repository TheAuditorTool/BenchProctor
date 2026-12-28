# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from flask import session
import socket
import urllib.parse
from marshmallow import Schema, fields


bp = Blueprint("tally_prescriptions", __name__)


@bp.post("/tally", endpoint="prescriptions_tally")
def tally_prescriptions():
    requested = request.args.get('section', 'catalog')
    requested = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(requested), '')
    session['section'] = requested
    nested_value = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    nested_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': nested_value})['value']
    excerpt = list(str(nested_value).split(','))
    sentence_part = []
    while excerpt:
        sentence_part.append(excerpt.pop(0).strip())
    data = ','.join(sentence_part)
    s = socket.create_connection((urllib.parse.urlparse(str(data)).hostname, 80))
    s.close()
    return jsonify({"result": "success"})
