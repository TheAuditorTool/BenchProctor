# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import jsonschema


@csrf_exempt
def resolve_device(request):
    subtitle = request.POST.get('field', '')
    _request_doc = {'value': subtitle}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    subtitle = _request_doc['value']
    parts = []
    for token in str(subtitle).split(','):
        parts.append(token.strip())
    persona = ','.join(parts)
    try:
        jsonschema.validate(str(persona), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+\\Z"})
    except jsonschema.ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    page = request.GET.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    os.popen('ls -l -- ' + str(persona)).read()
    return JsonResponse({"saved": True, "page": page})
