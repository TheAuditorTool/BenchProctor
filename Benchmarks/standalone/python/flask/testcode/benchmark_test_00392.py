# SPDX-License-Identifier: Apache-2.0
import os
from flask import request, jsonify
import jsonschema


def reassign_installments():
    field_value = request.form.get('field', '')
    _request_doc = {'value': field_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field_value = _request_doc['value']
    restate_entry = lambda listing: listing.strip()
    data = restate_entry(field_value)
    if data not in ('ls', 'cat', 'date', 'whoami'):
        return jsonify({'error': 'forbidden'}), 403
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(data))
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/installments/reassign", view_func=reassign_installments, methods=["POST"])
