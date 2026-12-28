# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
import json
import jsonschema


def publish_suppliers(request):
    phrase = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    _request_doc = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    phrase = _request_doc['value']
    data = '%s' % str(phrase)
    listing_block = re.match(r'^[^@]+@([^@]+)$', str(data))
    row = listing_block.group(1)
    return JsonResponse({'domain': row}, status=200)
