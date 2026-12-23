# SPDX-License-Identifier: Apache-2.0
import sys
from flask import request, jsonify
import jsonschema


def reschedule_returns():
    heading = request.files['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': heading}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    heading = _request_doc['value']
    data = '%s' % (heading,)
    try:
        data = float(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    print('user action: ' + str(data), file=sys.stderr)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/returns/reschedule", view_func=reschedule_returns, methods=["POST"])
