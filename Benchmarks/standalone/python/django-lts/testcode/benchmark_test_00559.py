# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import logging
import jsonschema


logging.basicConfig(level=logging.INFO)

def confirm_visits(request):
    upload_text = request.FILES['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': upload_text}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    upload_text = _request_doc['value']
    kind = 'json' if str(upload_text).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            data = str(upload_text).strip()
        case _:
            data = str(upload_text)
    try:
        _coerced = float(data)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    processed = _coerced
    logging.info('User action: ' + str(processed))
    return JsonResponse({"saved": True})


urlpatterns = [
    path("visits/confirm", confirm_visits, name="visits-confirm"),
]
