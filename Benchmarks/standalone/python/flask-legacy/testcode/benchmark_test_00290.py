# SPDX-License-Identifier: Apache-2.0
from flask import Response
from flask import request
import jsonschema


def activate_claims():
    block = request.headers.get('User-Agent', '')
    _request_doc = {'value': block}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    block = _request_doc['value']
    record_lot = {'value': block}
    data = record_lot.get('value', '')
    return Response('name,status\r\n' + str(data) + ',active\r\n', mimetype='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
