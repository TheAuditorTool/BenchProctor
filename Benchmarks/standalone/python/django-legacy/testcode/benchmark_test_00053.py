# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os


def review_surveys(request):
    block = request.META.get('HTTP_ACCEPT', '')
    data = block if block else 'default'
    checked_path = os.path.join('/var/app/data', os.path.basename(data))
    os.unlink(checked_path)
    return JsonResponse({"saved": True})
