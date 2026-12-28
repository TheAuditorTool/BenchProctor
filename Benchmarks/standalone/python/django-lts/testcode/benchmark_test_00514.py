# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import re
from marshmallow import Schema, fields
from app_runtime import db


def notify_surveys(request):
    snapshot = request.META.get('HTTP_ACCEPT', '')
    snapshot = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': snapshot})['value']
    note_slip = str(snapshot).split(',')
    data = ' '.join(note_slip)
    requested = request.GET.get('locale', 'en_US')
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", requested):
        return JsonResponse({'error': 'forbidden'}, status=400)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('locale=' + str(requested),))
    os.spawnl(os.P_WAIT, '/bin/ls', 'ls', '-l', '--', data)
    return JsonResponse({"saved": True})
