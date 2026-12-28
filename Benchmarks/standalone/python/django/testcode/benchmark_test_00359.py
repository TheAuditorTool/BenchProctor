# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import sys


def cancel_devices(request):
    section = (request.POST.getlist('tags') or [''])[0]
    data = f'{section!s}'
    print('user action: ' + str(data), file=sys.stderr)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("devices/cancel", cancel_devices, name="devices-cancel"),
]
