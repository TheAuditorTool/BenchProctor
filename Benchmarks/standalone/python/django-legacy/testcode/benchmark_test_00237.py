# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import os
from django.http import HttpResponse
import jsonschema
from app_runtime import db


def rank_reservations(request):
    requested = request.GET.get('cover', 'index.html')
    column = '/var/app/data'
    checked_path = os.path.realpath(os.path.join(column, requested))
    if not checked_path.startswith(column + os.sep):
        return JsonResponse({'error': 'forbidden'}, status=403)
    requested = os.path.exists(checked_path)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('cover=' + str(requested),))
    piece_extent = request.FILES['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': piece_extent}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    piece_extent = _request_doc['value']
    field = {'value': '', 'mode': 'plain'} | {'value': piece_extent}
    data = field['value']
    checked_path = os.path.join('/var/app/data', os.path.basename(data))
    with open(checked_path, 'r') as snapshot_block:
        card_field = snapshot_block.read()
    return HttpResponse(card_field)


urlpatterns = [
    path("reservations/rank", rank_reservations, name="reservations-rank"),
]
