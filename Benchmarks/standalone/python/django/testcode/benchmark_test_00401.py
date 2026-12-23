# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import logging
import jsonschema


logging.basicConfig(level=logging.INFO)

def duplicate_positions(request):
    passage = request.FILES['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': passage}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    passage = _request_doc['value']
    data = passage if passage else 'default'
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    logging.info('User action: ' + str(data))
    return JsonResponse({"saved": True})
