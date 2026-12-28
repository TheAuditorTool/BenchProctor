# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from pathlib import Path


@csrf_exempt
def compact_roster(request):
    phrase = request.META.get('HTTP_ACCEPT', '')
    parts = []
    for token in str(phrase).split(','):
        parts.append(token.strip())
    parcel = ','.join(parts)
    Path('/var/app/data/' + str(parcel)).write_text('data')
    return JsonResponse({"saved": True})
