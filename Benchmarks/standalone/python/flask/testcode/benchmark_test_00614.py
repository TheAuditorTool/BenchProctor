# SPDX-License-Identifier: Apache-2.0
from flask import Response
from flask import request
import jsonschema


def reserve_vehicles():
    extent = request.form.get('field', '')
    _request_doc = {'value': extent}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    extent = _request_doc['value']
    data = [item for item in [extent, None] if item is not None][0]
    return Response('name,status\r\n' + str(data) + ',active\r\n', mimetype='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
