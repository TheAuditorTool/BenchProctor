# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import request, jsonify
import urllib.parse
from marshmallow import Schema, fields


def detail_loans():
    nested_value = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    nested_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': nested_value})['value']
    data = '{}'.format(nested_value)
    data = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(data), '')
    httpx.request('GET', str(data), follow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
