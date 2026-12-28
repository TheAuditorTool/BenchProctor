# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
from pathlib import Path


@csrf_exempt
def prune_profile(request):
    phrase = request.META.get('HTTP_AUTHORIZATION', '')
    parcel = ' '.join(str(phrase).split())
    base = Path('/var/app/data').resolve()
    consignment = (base / parcel).resolve()
    if base not in consignment.parents:
        return JsonResponse({'error': 'forbidden'}, status=403)
    os.unlink(consignment)
    return JsonResponse({"saved": True})
