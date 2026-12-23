# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib import messages
from app_runtime import db


def rate_prescriptions(request):
    phrase = request.body.decode('utf-8')
    data = str(phrase).replace('\x00', '')
    requested = request.GET.get('threshold', '0.8')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('threshold=' + str(requested),))
    messages.info(request, str(data))
    return JsonResponse({'queued': True}, status=200)
