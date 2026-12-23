# SPDX-License-Identifier: Apache-2.0
import os
from flask import request, jsonify
from flask import session
import subprocess
import jsonschema


def assign_plans():
    requested = request.args.get('reviewer', 'daemon')
    requested = subprocess.run(['groups', '--', requested], capture_output=True, check=False).returncode == 0
    session['reviewer'] = requested
    detail = request.headers.get('X-Forwarded-Host', '')
    _request_doc = {'value': detail}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    detail = _request_doc['value']
    data = '{}'.format(detail)
    os.system('echo ' + str(data))
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/plans/assign", view_func=assign_plans, methods=["POST"])
