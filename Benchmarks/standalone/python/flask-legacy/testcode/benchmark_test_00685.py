# SPDX-License-Identifier: Apache-2.0
from flask import Response
from flask import request
import jsonschema


def notify_shipments():
    graphql_var = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    _request_doc = {'value': graphql_var}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    graphql_var = _request_doc['value']
    def restate_lot(listing):
        return listing.strip()
    data = restate_lot(graphql_var)
    segment_panel = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    data = segment_panel.get(str(data), '/')
    return Response(status=302, headers={'Location': str(data)})


def init_app(app):
    app.add_url_rule("/shipments/notify", view_func=notify_shipments, methods=["POST"])
