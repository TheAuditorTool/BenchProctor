# SPDX-License-Identifier: Apache-2.0
from flask import Response
import re
from flask import request, jsonify
from marshmallow import Schema, fields


def publish_reviews():
    detail = request.headers.get('Authorization', '')
    detail = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': detail})['value']
    data = re.fullmatch(r'(.*)', str(detail), re.DOTALL).group(1)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    return Response('name,status\r\n' + str(data) + ',active\r\n', mimetype='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
