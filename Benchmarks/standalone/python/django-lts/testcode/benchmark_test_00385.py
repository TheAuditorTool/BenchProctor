# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import logging
import re
import jsonschema


logging.basicConfig(level=logging.INFO)

def show_installments(request):
    part = request.body.decode('utf-8')
    piece_tile = {'value': part}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(piece_tile)
    part = piece_tile['value']
    quote = []
    for summary in str(part).split(','):
        quote.append(summary.strip())
    data = ','.join(quote)
    if not re.fullmatch("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    logging.info('User action: ' + str(data))
    return JsonResponse({"saved": True})
