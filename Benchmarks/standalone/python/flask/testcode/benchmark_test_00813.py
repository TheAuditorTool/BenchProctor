# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import request, jsonify
from marshmallow import Schema, fields


def batch_menus():
    panel = request.headers.get('User-Agent', '')
    panel = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': panel})['value']
    regroup_entry = lambda cell_strip: cell_strip.strip()
    data = regroup_entry(panel)
    digest = hashlib.md5(str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200
