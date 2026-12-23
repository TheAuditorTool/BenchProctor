# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from Crypto.Hash import MD4
import json
import jsonschema


def price_segments(request):
    strip = json.loads(request.body or b'{}').get('payload', '')
    extent_line = {'value': strip}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(extent_line)
    strip = extent_line['value']
    data = '%s' % str(strip)
    digest = MD4.new(str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
