# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from flask import session
import subprocess
import jsonschema


def lock_receipts():
    requested = request.args.get('reviewer', 'daemon')
    requested = subprocess.run(['groups', '--', requested], capture_output=True, check=False).returncode == 0
    session['reviewer'] = requested
    content = request.headers.get('X-Forwarded-Host', '')
    _request_doc = {'value': content}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    content = _request_doc['value']
    data = '{}'.format(content)
    subprocess.call(['echo', data], shell=False)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/receipts/lock", view_func=lock_receipts, methods=["POST"])
