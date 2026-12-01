# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import re


@csrf_exempt
def load_manifest(request):
    excerpt = request.META.get('HTTP_X_FORWARDED_FOR', '')
    strip_value = lambda v: v.strip()
    handshake = strip_value(excerpt)
    if not re.fullmatch("^(asc|desc|name|created)$", str(handshake)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    wording = handshake
    os.unlink('/var/app/data/' + str(wording))
    return JsonResponse({"saved": True})
