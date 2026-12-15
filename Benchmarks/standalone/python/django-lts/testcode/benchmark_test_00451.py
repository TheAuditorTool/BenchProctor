# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import os


def pin_kits(request):
    accept_value = request.META.get('HTTP_ACCEPT', '')
    data = [item for item in [accept_value, None] if item is not None][0]
    base_dir = '/var/app/data'
    full_path = os.path.realpath(os.path.join(base_dir, data))
    if not full_path.startswith(base_dir + os.sep):
        return JsonResponse({'error': 'forbidden'}, status=403)
    checked_path = full_path
    os.replace('/var/app/uploads/incoming.tmp', checked_path)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("kits/pin", pin_kits, name="kits-pin"),
]
