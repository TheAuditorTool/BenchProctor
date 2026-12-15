# SPDX-License-Identifier: Apache-2.0
from flask import session
from flask import request, jsonify
import jsonschema


def finalize_promotions():
    tag_header = (request.headers.getlist('X-Tag') or [''])[0]
    _request_doc = {'value': tag_header}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tag_header = _request_doc['value']
    data = ','.join(map(str.strip, str(tag_header).split(',')))
    _coerced = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    processed = _coerced
    session.update({'data': str(processed)})
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/promotions/finalize", view_func=finalize_promotions, methods=["POST"])
