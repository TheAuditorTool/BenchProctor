# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import re


@csrf_exempt
def rotate_label(request):
    passage = request.META.get('HTTP_REFERER', '')
    parcel = ' '.join(str(passage).split())
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", parcel):
        return JsonResponse({'error': 'forbidden'}, status=400)
    consignment = parcel
    os.system('echo ' + str(consignment))
    return JsonResponse({"saved": True})
