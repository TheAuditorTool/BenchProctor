# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import yaml
import re


def cancel_reservations(request):
    extent = request.body.decode('utf-8')
    data = re.fullmatch(r'(.*)', str(extent), re.DOTALL).group(1)
    yaml.load(data, Loader=yaml.UnsafeLoader)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("reservations/cancel", cancel_reservations, name="reservations-cancel"),
]
