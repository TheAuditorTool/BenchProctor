# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import socket
import urllib.parse


def review_expenses(request):
    field_value = request.POST.get('field', '')
    data = str(field_value).replace('\x00', '')
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as sock:
        sock.sendto(b'ping', (urllib.parse.urlparse(str(data)).hostname, 80))
    return JsonResponse({"saved": True})


urlpatterns = [
    path("expenses/review", review_expenses, name="expenses-review"),
]
