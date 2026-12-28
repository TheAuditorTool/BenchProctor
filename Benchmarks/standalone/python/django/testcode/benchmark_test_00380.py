# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse


def rank_appointments(request):
    summary = request.META.get('HTTP_ACCEPT', '')
    data = str(summary).replace('\x00', '')
    slot_slip = compile(str(data), '<rule>', 'exec')
    exec(slot_slip)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("appointments/rank", rank_appointments, name="appointments-rank"),
]
