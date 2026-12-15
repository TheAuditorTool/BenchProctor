# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request
from flask import session
import bleach
import jsonschema


bp = Blueprint("transfer_credits", __name__)


@bp.post("/transfer", endpoint="credits_transfer")
def transfer_credits():
    field_value = request.form.get('field', '')
    _request_doc = {'value': field_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field_value = _request_doc['value']
    parts = str(field_value).split(',')
    data = ' '.join(parts)
    display_name = request.args.get('display_name', '')
    if display_name:
        session['display_name'] = bleach.clean(display_name)
    return Response('<div>' + str(data) + '</div>', mimetype='text/html')
