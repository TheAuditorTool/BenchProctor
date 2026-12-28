# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import os
import re
from marshmallow import Schema, fields
from app_runtime import db


def resume_dispatches(request):
    field = request.META.get('HTTP_ACCEPT', '')
    field = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': field})['value']
    title_line = str(field).split(',')
    data = ' '.join(title_line)
    requested = request.GET.get('locale', 'en_US')
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", requested):
        return JsonResponse({'error': 'forbidden'}, status=400)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('locale=' + str(requested),))
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(data))
    return JsonResponse({"saved": True})


urlpatterns = [
    path("dispatches/resume", resume_dispatches, name="dispatches-resume"),
]
