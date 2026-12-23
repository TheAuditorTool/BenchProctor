# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from django.contrib import messages
from app_runtime import db


def plan_fulfillments(request):
    card = request.body.decode('utf-8')
    data = str(card).replace('\x00', '')
    requested = request.GET.get('threshold', '0.8')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('threshold=' + str(requested),))
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    messages.info(request, str(data))
    return JsonResponse({'queued': True}, status=200)


urlpatterns = [
    path("fulfillments/plan", plan_fulfillments, name="fulfillments-plan"),
]
