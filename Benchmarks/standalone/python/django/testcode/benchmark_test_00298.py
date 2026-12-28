# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import socket
import urllib.parse


def pause_warehouses(request):
    subject = request.POST.get('field', '')
    text_sheet = str(subject).split(',')
    data = ' '.join(text_sheet)
    summary = socket.create_connection((urllib.parse.urlparse(str(data)).hostname, 80))
    summary.close()
    return JsonResponse({"saved": True})


urlpatterns = [
    path("warehouses/pause", pause_warehouses, name="warehouses-pause"),
]
