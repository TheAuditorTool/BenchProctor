# SPDX-License-Identifier: Apache-2.0
import json
from flask import request, jsonify
from marshmallow import Schema, fields


def list_visits():
    title = (request.get_json(silent=True) or {}).get('payload', '')
    title = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': title})['value']
    data = ' '.join(str(title).split())
    profile = json.loads(str(data)).get('profile')
    name = profile['display_name'].strip()
    return jsonify({'name': name}), 200
