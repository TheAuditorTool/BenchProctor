# SPDX-License-Identifier: Apache-2.0
import sys
from flask import request, jsonify
import jsonschema


def summarize_trainings():
    upload_text = request.files['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': upload_text}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    upload_text = _request_doc['value']
    data = ','.join(map(str.strip, str(upload_text).split(',')))
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    print('user action: ' + str(data), file=sys.stderr)
    return jsonify({"result": "success"})
