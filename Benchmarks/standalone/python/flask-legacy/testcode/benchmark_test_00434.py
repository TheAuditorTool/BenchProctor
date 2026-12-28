# SPDX-License-Identifier: Apache-2.0
import re
from flask import request, jsonify
import jsonschema


def track_pledges():
    remark = request.files['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': remark}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    remark = _request_doc['value']
    if not re.fullmatch("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$", remark):
        return jsonify({'error': 'forbidden'}), 400
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (remark,))
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/pledges/track", view_func=track_pledges, methods=["POST"])
