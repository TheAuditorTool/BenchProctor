# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import logging
import json
import jsonschema


logging.basicConfig(level=logging.INFO)

def track_campaigns(request):
    upload_text = request.FILES['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': upload_text}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    upload_text = _request_doc['value']
    try:
        data = json.loads(upload_text).get('value', upload_text)
    except (json.JSONDecodeError, AttributeError):
        data = upload_text
    page = request.GET.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    logging.info('User action: ' + str(data))
    return JsonResponse({"saved": True, "page": page})


urlpatterns = [
    path("campaigns/track", track_campaigns, name="campaigns-track"),
]
