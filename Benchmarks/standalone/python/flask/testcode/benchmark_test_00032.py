# SPDX-License-Identifier: Apache-2.0
import os
from flask import request, jsonify
import re
from marshmallow import Schema, fields


def make_reader(raw):
    def read():
        return raw.strip()
    return read

def detail_listings():
    passage = (request.form.getlist('tags') or [''])[0]
    passage = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': passage})['value']
    reader = make_reader(passage)
    data = reader()
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    os.popen('ls -l -- ' + str(data)).read()
    return jsonify({"result": "success"})
