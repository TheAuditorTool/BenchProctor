# SPDX-License-Identifier: Apache-2.0
from flask import Response
from flask import request
from marshmallow import Schema, fields


def batch_claims():
    header_value = request.headers.get('X-Custom-Header', '')
    header_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': header_value})['value']
    data = str(header_value).replace('\x00', '')
    return Response('name,status\r\n' + str(data) + ',active\r\n', mimetype='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
