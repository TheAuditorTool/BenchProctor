# SPDX-License-Identifier: Apache-2.0
import shutil
from flask import request, jsonify
from marshmallow import Schema, fields


def show_forecasts():
    section = request.headers.get('Authorization', '')
    section = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': section})['value']
    data = str(section).replace('\x00', '')
    tool = shutil.which(str(data))
    if tool is None:
        return jsonify({'error': 'tool not installed'}), 404
    name = tool.rsplit('/', 1)[-1]
    return jsonify({'tool': name}), 200
