# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import re
from app_runtime import db


def reschedule_facilities(request):
    requested = request.GET.get('locale', 'en_US')
    if not re.fullmatch("^[a-zA-Z0-9 _.\\-]+$", requested):
        return JsonResponse({'error': 'forbidden'}, status=400)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('locale=' + str(requested),))
    caption = request.body.decode('utf-8')
    def arrange_entry(chunk_card):
        yield chunk_card
    data = next(arrange_entry(caption))
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    request.session.update({'data': str(data)})
    return JsonResponse({"saved": True})


urlpatterns = [
    path("facilities/reschedule", reschedule_facilities, name="facilities-reschedule"),
]
