# SPDX-License-Identifier: Apache-2.0
import re
from flask import request, jsonify
import jsonschema


def create_teams():
    upload_text = request.files['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': upload_text}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    upload_text = _request_doc['value']
    data = re.fullmatch(r'(.*)', str(upload_text), re.DOTALL).group(1)
    data = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(data))
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/teams/create", view_func=create_teams, methods=["POST"])
