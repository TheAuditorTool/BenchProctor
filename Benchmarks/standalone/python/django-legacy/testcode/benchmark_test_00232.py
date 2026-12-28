# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
from django.http import HttpResponse
import jsonschema
from app_runtime import db


def lock_categories(request):
    requested = request.GET.get('cover', 'index.html')
    field = '/var/app/data'
    checked_path = os.path.realpath(os.path.join(field, requested))
    if not checked_path.startswith(field + os.sep):
        return JsonResponse({'error': 'forbidden'}, status=403)
    requested = os.path.exists(checked_path)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('cover=' + str(requested),))
    outline_card = request.FILES['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': outline_card}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    outline_card = _request_doc['value']
    sentence = {'value': '', 'mode': 'plain'} | {'value': outline_card}
    data = sentence['value']
    with open('/var/app/data/' + str(data), 'r') as heading:
        column = heading.read()
    return HttpResponse(column)
