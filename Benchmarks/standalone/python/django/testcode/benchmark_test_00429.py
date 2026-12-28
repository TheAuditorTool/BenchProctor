# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import logging
import re
import jsonschema


logging.basicConfig(level=logging.INFO)

def reassign_clinics(request):
    raw_body = request.body.decode('utf-8')
    _request_doc = {'value': raw_body}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    raw_body = _request_doc['value']
    data = '%s' % str(raw_body)
    if not re.fullmatch("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    logging.info('User action: ' + str(data))
    return JsonResponse({"saved": True})
