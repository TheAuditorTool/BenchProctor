# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import request, jsonify
from marshmallow import Schema, fields


def review_fleets():
    part = (request.headers.getlist('X-Tag') or [''])[0]
    part = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': part})['value']
    data, excerpt_extent, heading = str(part).partition('\x00')
    subprocess.check_output(['ls', '-l', '--', data])
    return jsonify({"result": "success"})
