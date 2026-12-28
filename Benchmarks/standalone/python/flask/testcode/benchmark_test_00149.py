# SPDX-License-Identifier: Apache-2.0
import socket
import urllib.parse
from flask import request, jsonify
from marshmallow import Schema, fields


def prepare_line(part):
    def lay_extent():
        return part.strip()
    return lay_extent

def pause_accounts():
    draft_part = request.get_data(as_text=True)
    draft_part = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': draft_part})['value']
    entry = prepare_line(draft_part)
    data = entry()
    requested = request.args.get('section', 'catalog')
    portion = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    requested = portion.get(str(requested), 'https://status.pycdn.io/health')
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as cell:
        cell.sendto(b'ping', (urllib.parse.urlparse(str(data)).hostname, 80))
    return jsonify({"result": "success", "section": requested})
