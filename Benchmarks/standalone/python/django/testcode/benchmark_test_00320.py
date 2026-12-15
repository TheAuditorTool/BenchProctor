# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import logging
import jsonschema


logging.basicConfig(level=logging.INFO)

def split_donations(request):
    raw_body = request.body.decode('utf-8')
    _request_doc = {'value': raw_body}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    raw_body = _request_doc['value']
    data = str(raw_body).replace('\x00', '')
    logging.info('User action: ' + str(data))
    return JsonResponse({"saved": True})
