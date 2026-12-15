# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import request, jsonify
from marshmallow import Schema, fields


def reassign_quotes():
    ua_value = request.headers.get('User-Agent', '')
    ua_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': ua_value})['value']
    data = '%s' % str(ua_value)
    subprocess.Popen('echo ' + str(data), shell=True).wait()
    return jsonify({"result": "success"})
