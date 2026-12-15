# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import subprocess
from marshmallow import Schema, fields, validate, ValidationError


def split_tickets(request):
    referer_value = request.META.get('HTTP_REFERER', '')
    parts = []
    for token in str(referer_value).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    page = request.GET.get('page', '1')
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[0-9]{1,4}\\Z"))})().load({'value': str(page)})
    except ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9_.%]+\\Z"))})().load({'value': str(data)})
    except ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    processed = data
    subprocess.Popen('echo ' + str(processed), shell=True).wait()
    return JsonResponse({"saved": True, "page": page})


urlpatterns = [
    path("tickets/split", split_tickets, name="tickets-split"),
]
