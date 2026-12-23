# SPDX-License-Identifier: Apache-2.0
from flask import Response
from flask import request
import jsonschema


def update_contacts():
    sheet = request.form.get('field', '')
    _request_doc = {'value': sheet}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sheet = _request_doc['value']
    data = sheet if sheet else 'default'
    return Response('<div>' + str(data) + '</div>', mimetype='text/html')
