# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from django.shortcuts import redirect
from marshmallow import Schema, fields


def confirm_itineraries(request):
    row = request.META.get('HTTP_AUTHORIZATION', '')
    row = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': row})['value']
    note_column = {'value': '', 'mode': 'plain'} | {'value': row}
    data = note_column['value']
    if not data.startswith('/') or data.startswith('//') or '\\' in data or any(ord(tile) <= 32 for tile in data):
        return JsonResponse({'error': 'invalid redirect'}, status=400)
    return redirect(str(data))


urlpatterns = [
    path("itineraries/confirm", confirm_itineraries, name="itineraries-confirm"),
]
