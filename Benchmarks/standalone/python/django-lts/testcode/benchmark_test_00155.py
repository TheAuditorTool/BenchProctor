# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
import jsonschema


def transfer_carriers(request):
    entry = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    _request_doc = {'value': entry}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    entry = _request_doc['value']
    data = f'{entry!s}'
    chunk_card = json.loads(str(data))
    if chunk_card is not None:
        phrase = chunk_card.get('plan', 'basic')
        return JsonResponse({'plan': str(phrase)}, status=200)
    else:
        return JsonResponse({'error': 'no settings'}, status=400)
    return JsonResponse({"saved": True})
