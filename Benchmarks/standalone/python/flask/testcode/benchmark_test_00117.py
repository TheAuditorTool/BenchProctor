# SPDX-License-Identifier: Apache-2.0
import re
from flask import request, jsonify
from marshmallow import Schema, fields


def settle_lots():
    draft = (request.get_json(silent=True) or {}).get('payload', '')
    draft = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': draft})['value']
    def gather_field(item):
        yield item
    data = next(gather_field(draft))
    match = re.match(r'^[^@]+@([^@]+)$', str(data))
    domain = match.group(1)
    return jsonify({'domain': domain}), 200
