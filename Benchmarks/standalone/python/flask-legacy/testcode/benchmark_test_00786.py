# SPDX-License-Identifier: Apache-2.0
import os
from flask import request, jsonify
import jsonschema


def cancel_agreements():
    draft = request.files['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': draft}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    draft = _request_doc['value']
    data = '{}'.format(draft)
    os.unlink('/var/app/data/' + str(data))
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/agreements/cancel", view_func=cancel_agreements, methods=["POST"])
