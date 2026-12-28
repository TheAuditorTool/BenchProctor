# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import jsonschema


def resume_estimates():
    page = request.files['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': page}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    page = _request_doc['value']
    page = 'true' if str(page).lower() in ('true', '1', 'yes', 'on') else 'false'
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (page,))
    return jsonify({"result": "success"})
