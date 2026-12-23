# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
import jsonschema


def close_proposals(request):
    note = request.META.get('HTTP_USER_AGENT', '')
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    data = '%s' % str(note)
    page_part = json.loads(str(data)).get('profile')
    if page_part is None:
        return JsonResponse({'error': 'no profile'}, status=400)
    name = page_part['display_name'].strip()
    return JsonResponse({'name': name}, status=200)
