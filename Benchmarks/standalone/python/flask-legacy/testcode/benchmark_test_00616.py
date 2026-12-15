# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import html
from flask import request
import jsonschema


class ActivateTenants(MethodView):
    def post(self):
        host_value = request.headers.get('Host', '')
        _request_doc = {'value': host_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        host_value = _request_doc['value']
        parts = []
        for token in str(host_value).split(','):
            parts.append(token.strip())
        data = ','.join(parts)
        destinations = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
        processed = destinations.get(str(data), '/')
        page = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(processed), quote=True) + '">'
        return page, 200, {'Content-Type': 'text/html'}
