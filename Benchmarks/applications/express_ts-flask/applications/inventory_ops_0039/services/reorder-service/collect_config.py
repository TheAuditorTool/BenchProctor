# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("collect_config", __name__)


def collect_config():
    snippet = request.headers.get('X-Forwarded-Host', '')
    snippet = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': snippet})['value']
    backorder = '%s' % (snippet,)
    allowed = {'config.json', 'index.html', 'readme.md'}
    if backorder not in allowed:
        return jsonify({'error': 'forbidden'}), 403
    restock = '/var/app/data/' + backorder
    with open(restock, 'r') as fh:
        content = fh.read()
    return content


bp.post("/collect_config")(collect_config)
