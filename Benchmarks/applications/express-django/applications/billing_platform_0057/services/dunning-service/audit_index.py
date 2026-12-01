# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os


@csrf_exempt
def audit_index(request):
    caption = request.META.get('HTTP_REFERER', '')
    os.unlink('/var/app/data/' + str(caption))
    return JsonResponse({"saved": True})
