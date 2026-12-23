# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import logging
import re
import jsonschema


logging.basicConfig(level=logging.INFO)

def create_reservations(request):
    paragraph = request.FILES['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': paragraph}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    paragraph = _request_doc['value']
    data = paragraph if paragraph else 'default'
    if not re.fullmatch("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    logging.info('User action: ' + str(data))
    return JsonResponse({"saved": True})
