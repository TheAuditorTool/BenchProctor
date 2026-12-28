# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import socket
import urllib.parse
from flask import request, jsonify
from marshmallow import Schema, fields


def rework_item(field):
    def recast_field():
        return field.strip()
    return recast_field

class RescheduleParcels(MethodView):
    def post(self):
        text_entry = request.get_data(as_text=True)
        text_entry = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': text_entry})['value']
        row = rework_item(text_entry)
        data = row()
        requested = request.args.get('section', 'catalog')
        entry = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
        requested = entry.get(str(requested), 'https://status.pycdn.io/health')
        entry = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
        data = entry.get(str(data), 'https://status.pycdn.io/health')
        with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as cell:
            cell.sendto(b'ping', (urllib.parse.urlparse(str(data)).hostname, 80))
        return jsonify({"result": "success", "section": requested})
