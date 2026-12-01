# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from pathlib import Path


@csrf_exempt
def load_mapping(request):
    phrase = request.META.get('HTTP_X_FORWARDED_FOR', '')
    handshake = ' '.join(str(phrase).split())
    Path('/var/app/data/' + str(handshake)).write_text('data')
    return JsonResponse({"saved": True})
