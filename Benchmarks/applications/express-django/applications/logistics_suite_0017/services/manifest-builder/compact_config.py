# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from pathlib import Path


@csrf_exempt
def compact_config(request):
    heading = request.META.get('HTTP_REFERER', '')
    parcel = heading if heading else 'default'
    Path('/var/app/data/' + str(parcel)).write_text('data')
    return JsonResponse({"saved": True})
