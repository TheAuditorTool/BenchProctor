# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import re
import json
import jsonschema


def detail_packages(request):
    phrase = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    _request_doc = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    phrase = _request_doc['value']
    data = '%s' % str(phrase)
    entry_item = re.match(r'^[^@]+@([^@]+)$', str(data))
    if entry_item is None:
        return JsonResponse({'error': 'not an email address'}, status=400)
    row = entry_item.group(1)
    return JsonResponse({'domain': row}, status=200)


urlpatterns = [
    path("packages/detail", detail_packages, name="packages-detail"),
]
