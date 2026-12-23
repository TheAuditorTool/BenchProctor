# SPDX-License-Identifier: Apache-2.0
import re
from flask import request, jsonify
import subprocess
from marshmallow import Schema, fields


def prioritize_proposals():
    tag_value = (request.form.getlist('tags') or [''])[0]
    tag_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tag_value})['value']
    if tag_value:
        data = tag_value
    else:
        data = ''
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    subprocess.check_output('ls -l -- ' + str(data), shell=True)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/proposals/prioritize", view_func=prioritize_proposals, methods=["POST"])
