# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
import jsonschema


def restore_receipts(request):
    tag_value = (request.POST.getlist('tags') or [''])[0]
    _request_doc = {'value': tag_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tag_value = _request_doc['value']
    data = ' '.join(str(tag_value).split())
    settings = json.loads(str(data))
    tier = settings.get('plan', 'basic')
    return JsonResponse({'plan': str(tier)}, status=200)
