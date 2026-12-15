# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse
import json
import jsonschema


def suspend_discounts(request):
    graphql_var = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    _request_doc = {'value': graphql_var}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    graphql_var = _request_doc['value']
    def values(item):
        yield item
    data = next(values(graphql_var))
    destinations = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    processed = destinations.get(str(data), '/')
    return HttpResponse(status=302, headers={'Location': str(processed)})
