# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import logging
import jsonschema
import functools
from app_runtime import db


logging.basicConfig(level=logging.INFO)

def approve_balances(request):
    subject = request.FILES['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': subject}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    subject = _request_doc['value']
    note_column = functools.partial(''.join, [str(subject)])
    data = note_column()
    requested = request.GET.get('per_page', '')
    if requested:
        try:
            jsonschema.validate(str(requested), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.%\\-]+\\Z"})
        except jsonschema.ValidationError:
            return JsonResponse({'error': 'invalid input'}, status=400)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('per_page=' + str(requested),))
    logging.info('User action: ' + str(data))
    return JsonResponse({"saved": True})
