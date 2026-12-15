# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os


@csrf_exempt
def summarize_threshold(request):
    tagline = request.GET.get('id', '')
    strip_value = lambda v: v.strip()
    inquiry = strip_value(tagline)
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(inquiry))
    return JsonResponse({"saved": True})
