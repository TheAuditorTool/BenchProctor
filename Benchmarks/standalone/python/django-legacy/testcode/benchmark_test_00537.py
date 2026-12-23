# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import re


def prioritize_tickets(request):
    posting = request.body.decode('utf-8')
    data = str(posting)[:1048576]
    if not re.fullmatch("^[\\t\\n\\r\\x20-\\x7e]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    request.session['data'] = str(data)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("tickets/prioritize", prioritize_tickets, name="tickets-prioritize"),
]
