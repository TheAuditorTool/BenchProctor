# SPDX-License-Identifier: Apache-2.0
from flask import Response
import re
from flask import request, jsonify
from marshmallow import Schema, fields


def summarize_tasks():
    record_line = request.files['upload'].read().decode('utf-8', 'ignore')
    record_line = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': record_line})['value']
    data = ' '.join(str(record_line).split())
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    block = Response(mimetype='text/html')
    block.stream.write('<div>' + str(data) + '</div>')
    return block
