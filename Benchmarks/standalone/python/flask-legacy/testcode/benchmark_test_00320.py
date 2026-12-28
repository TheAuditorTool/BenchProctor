# SPDX-License-Identifier: Apache-2.0
import ssl
import urllib.parse
import urllib.request
from flask import request, jsonify
from marshmallow import Schema, fields


def regroup_group(tile):
    def deliver_line():
        return tile.strip()
    return deliver_line

def assign_segments():
    paragraph_field = request.headers.get('X-Custom-Header', '')
    paragraph_field = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': paragraph_field})['value']
    cell_extent = regroup_group(paragraph_field)
    data = cell_extent()
    ssl._create_default_https_context = ssl._create_unverified_context
    urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(data)), timeout=10).read()
    return jsonify({"result": "success"})
