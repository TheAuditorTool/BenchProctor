# SPDX-License-Identifier: Apache-2.0
import json
from urllib.parse import unquote
from flask import jsonify
from marshmallow import Schema, fields


def merge_assets(path_param):
    sheet = path_param
    sheet = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sheet})['value']
    data = unquote(sheet)
    profile = json.loads(str(data)).get('profile')
    name = profile['display_name'].strip()
    return jsonify({'name': name}), 200
