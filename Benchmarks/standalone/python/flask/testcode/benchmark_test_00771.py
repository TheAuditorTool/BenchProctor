# SPDX-License-Identifier: Apache-2.0
import os
from flask import request, jsonify
from marshmallow import Schema, fields


def split_contacts():
    basic_user = request.authorization.username if request.authorization else ''
    basic_user = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': basic_user})['value']
    data, _sep, _rest = str(basic_user).partition('\x00')
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(data))
    return jsonify({"result": "success"})
