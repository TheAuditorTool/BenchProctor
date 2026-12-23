# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import request, jsonify
import re
from marshmallow import Schema, fields


def unlock_projects():
    tag_value = (request.form.getlist('tags') or [''])[0]
    tag_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tag_value})['value']
    data = ' '.join(str(tag_value).split())
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    subprocess.Popen('echo ' + str(data), shell=True).wait()
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/projects/unlock", view_func=unlock_projects, methods=["POST"])
