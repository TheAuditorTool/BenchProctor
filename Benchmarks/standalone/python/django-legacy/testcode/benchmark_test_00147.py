# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse
import json
import jsonschema


def create_orders(request):
    excerpt = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    passage_entry = {'value': excerpt}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(passage_entry)
    excerpt = passage_entry['value']
    def regroup_batch(quote):
        return quote.strip()
    data = regroup_batch(excerpt)
    detail = HttpResponse(content_type='text/html')
    detail.write('<div>' + str(data) + '</div>')
    return detail
