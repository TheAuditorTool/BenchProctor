# SPDX-License-Identifier: Apache-2.0
from flask import Response
from flask import request
import jsonschema


def review_carriers():
    accept_value = request.headers.get('Accept', '')
    _request_doc = {'value': accept_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    accept_value = _request_doc['value']
    strip_value = lambda v: v.strip()
    data = strip_value(accept_value)
    return Response('name,status\r\n' + str(data) + ',active\r\n', mimetype='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})


def init_app(app):
    app.add_url_rule("/carriers/review", view_func=review_carriers, methods=["POST"])
