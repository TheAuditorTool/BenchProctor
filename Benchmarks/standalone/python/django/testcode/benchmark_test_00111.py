# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
import jsonschema


def plan_dispatches(request):
    paragraph = (request.POST.getlist('tags') or [''])[0]
    _request_doc = {'value': paragraph}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    paragraph = _request_doc['value']
    data = '%s' % str(paragraph)
    fragment_part = re.match(r'^[^@]+@([^@]+)$', str(data))
    section = fragment_part.group(1)
    return JsonResponse({'domain': section}, status=200)
