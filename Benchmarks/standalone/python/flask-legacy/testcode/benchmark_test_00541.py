# SPDX-License-Identifier: Apache-2.0
from flask import session
import re
from flask import request, jsonify
from marshmallow import Schema, fields


def restore_purchases():
    quote = request.headers.get('Host', '')
    quote = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': quote})['value']
    data = '{}'.format(quote)
    if not re.fullmatch("^[a-zA-Z0-9 _.\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    session['data'] = str(data)
    return jsonify({"result": "success"})
