# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
import jsonschema


def price_contacts(request):
    paragraph = (request.POST.getlist('tags') or [''])[0]
    _request_doc = {'value': paragraph}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    paragraph = _request_doc['value']
    data = '%s' % str(paragraph)
    sample_tile = re.match(r'^[^@]+@([^@]+)$', str(data))
    snapshot = sample_tile.group(1) if sample_tile else ''
    return JsonResponse({'domain': snapshot}, status=200)
