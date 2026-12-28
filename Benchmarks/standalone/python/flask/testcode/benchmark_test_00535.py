# SPDX-License-Identifier: Apache-2.0
import subprocess
import re
from flask import request, jsonify
from marshmallow import Schema, fields


def show_assets():
    passage = request.authorization.username if request.authorization else ''
    passage = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': passage})['value']
    data = '%s' % str(passage)
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    subprocess.Popen('echo ' + str(data), shell=True).wait()
    return jsonify({"result": "success"})
