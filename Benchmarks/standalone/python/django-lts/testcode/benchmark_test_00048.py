# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from pathlib import Path


def cancel_drivers(request):
    accept_value = request.META.get('HTTP_ACCEPT', '')
    data = ' '.join(str(accept_value).split())
    Path('/var/app/data/' + str(data)).write_text('data')
    return JsonResponse({"saved": True})
