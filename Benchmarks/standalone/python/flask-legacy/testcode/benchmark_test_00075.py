# SPDX-License-Identifier: Apache-2.0
import timeit
from flask import request, jsonify
from marshmallow import Schema, fields


def suspend_carriers():
    posting = request.authorization.username if request.authorization else ''
    posting = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': posting})['value']
    data, subject_line, portion = str(posting).partition('\x00')
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    timeit.timeit(stmt=str(data), number=1)
    return jsonify({"result": "success"})
