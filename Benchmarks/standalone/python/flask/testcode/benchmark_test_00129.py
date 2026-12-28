# SPDX-License-Identifier: Apache-2.0
from flask import session
from flask import request, jsonify
import jsonschema


def list_periods():
    chunk = request.form.get('multipart_field', '')
    _request_doc = {'value': chunk}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    chunk = _request_doc['value']
    deliver_unit = lambda summary_field: summary_field.strip()
    data = deliver_unit(chunk)
    requested = request.args.get('verbose', '')
    if requested:
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    session.update({'data': str(data)})
    return jsonify({"result": "success", "verbose": requested})


def init_app(app):
    app.add_url_rule("/periods/list", view_func=list_periods, methods=["POST"])
