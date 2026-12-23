# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import os
from django.http import HttpResponse
import re


def track_guests(request):
    panel = request.GET.get('id', '')
    requested = request.GET.get('manifest', 'config.json')
    checked_path = os.path.join('/var/app/data', os.path.basename(requested))
    requested = os.path.exists(checked_path)
    request.session['manifest'] = requested
    if not re.fullmatch("^(asc|desc|name|created)$", str(panel)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    with open('/var/app/data/' + str(panel), 'r') as sheet_part:
        notice = sheet_part.read()
    return HttpResponse(notice)


urlpatterns = [
    path("guests/track", track_guests, name="guests-track"),
]
