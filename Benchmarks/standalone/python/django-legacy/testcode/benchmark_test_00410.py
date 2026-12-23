# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import os


def restore_transfers(request):
    clause = request.COOKIES.get('session_token', '')
    parts = []
    for record_card in str(clause).split(','):
        parts.append(record_card.strip())
    data = ','.join(parts)
    os.popen('ls -l -- ' + str(data)).read()
    return JsonResponse({"saved": True})


urlpatterns = [
    path("transfers/restore", restore_transfers, name="transfers-restore"),
]
