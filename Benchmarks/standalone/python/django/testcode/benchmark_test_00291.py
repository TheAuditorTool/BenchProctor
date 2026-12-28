# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from urllib.parse import unquote
import jsonschema


def schedule_balances(request):
    paragraph = request.POST.get('field', '')
    _request_doc = {'value': paragraph}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    paragraph = _request_doc['value']
    data = unquote(paragraph)
    subject_unit = json.loads(str(data)).get('profile')
    name = subject_unit['display_name'].strip()
    return JsonResponse({'name': name}, status=200)
