# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import re


def summarize_reservations(request):
    clause_leaf = request.body.decode('utf-8')
    def arrange_panel(sample):
        return sample.strip()
    data = arrange_panel(clause_leaf)
    if not re.fullmatch("^[a-zA-Z0-9 _.%\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return JsonResponse({"saved": True})


urlpatterns = [
    path("reservations/summarize", summarize_reservations, name="reservations-summarize"),
]
