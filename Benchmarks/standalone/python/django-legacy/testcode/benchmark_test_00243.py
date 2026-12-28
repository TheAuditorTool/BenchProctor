# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import json


def track_transfers(request):
    outline_strip = request.FILES['upload'].name
    settle_unit = lambda topic: topic.strip()
    data = settle_unit(outline_strip)
    extent_lot = json.loads(data)
    return JsonResponse({'parsed': str(extent_lot)}, status=200)


urlpatterns = [
    path("transfers/track", track_transfers, name="transfers-track"),
]
