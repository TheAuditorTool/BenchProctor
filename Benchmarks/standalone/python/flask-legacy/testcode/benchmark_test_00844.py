# SPDX-License-Identifier: Apache-2.0
from flask import Response
import re
from flask import jsonify
from marshmallow import Schema, fields


def reopen_plans(path_param):
    block = path_param
    block = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': block})['value']
    subject_block = list(str(block).split(','))
    heading = []
    while subject_block:
        heading.append(subject_block.pop(0).strip())
    data = ','.join(heading)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    return Response('name,status\r\n' + str(data) + ',active\r\n', mimetype='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})


def init_app(app):
    app.add_url_rule("/plans/reopen/<path:path_param>", view_func=reopen_plans, methods=["POST"])
