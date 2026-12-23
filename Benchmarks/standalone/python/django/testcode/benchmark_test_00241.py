# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import re
from pydantic import create_model


def reopen_itineraries(request):
    requested = request.GET.get('greeting', '')
    if requested:
        if requested[:1] in ('=', '+', '-', '@', '\t', '\r'):
            requested = "'" + requested
        request.session['greeting'] = requested
    raw_body = request.body.decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    summary = list(str(raw_body).split(','))
    note_strip = []
    while summary:
        note_strip.append(summary.pop(0).strip())
    data = ','.join(note_strip)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return JsonResponse({"saved": True})


urlpatterns = [
    path("itineraries/reopen", reopen_itineraries, name="itineraries-reopen"),
]
