# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import logging
import jsonschema


logging.basicConfig(level=logging.INFO)

def restore_shipments(request):
    summary = request.body.decode('utf-8')
    row_column = {'value': summary}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(row_column)
    summary = row_column['value']
    quote = []
    for panel in str(summary).split(','):
        quote.append(panel.strip())
    data = ','.join(quote)
    try:
        jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.%\\-]+\\Z"})
    except jsonschema.ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    logging.info('User action: ' + str(data))
    return JsonResponse({"saved": True})
