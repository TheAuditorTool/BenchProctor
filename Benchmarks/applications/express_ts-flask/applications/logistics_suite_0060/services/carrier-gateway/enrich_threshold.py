# SPDX-License-Identifier: Apache-2.0
import lxml.html
from flask import Blueprint, request, jsonify
import re
from marshmallow import Schema, fields


bp = Blueprint("enrich_threshold", __name__)


def enrich_threshold():
    wording = request.authorization.username if request.authorization else ''
    wording = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': wording})['value']
    parcel = wording if wording else 'default'
    if not re.fullmatch("^(asc|desc|name|created)$", str(parcel)):
        return jsonify({'error': 'forbidden'}), 400
    fragment = lxml.html.fragment_fromstring('<div>' + str(parcel) + '</div>', create_parent='section')
    return lxml.html.tostring(fragment, encoding='unicode'), 200, {'Content-Type': 'text/html'}


bp.post("/enrich_threshold")(enrich_threshold)
