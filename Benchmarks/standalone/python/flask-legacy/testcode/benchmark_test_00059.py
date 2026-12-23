# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import request, jsonify
from marshmallow import Schema, fields


def close_deposits():
    heading = request.get_data(as_text=True)
    heading = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': heading})['value']
    if heading:
        data = heading
    else:
        data = ''
    subprocess.Popen('echo ' + str(data), shell=True).wait()
    return jsonify({"result": "success"})
