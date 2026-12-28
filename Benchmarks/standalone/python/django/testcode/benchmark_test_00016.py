# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import logging
import re
import jsonschema


logging.basicConfig(level=logging.INFO)

def merge_prices(request):
    raw_body = request.body.decode('utf-8')
    _request_doc = {'value': raw_body}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    raw_body = _request_doc['value']
    data, fragment, item_piece = str(raw_body).partition('\x00')
    requested = request.GET.get('signature', '')
    if requested:
        requested = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(requested))
    if not re.fullmatch("^[a-zA-Z0-9 _.%\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    logging.info('User action: ' + str(data))
    return JsonResponse({"saved": True, "signature": requested})
