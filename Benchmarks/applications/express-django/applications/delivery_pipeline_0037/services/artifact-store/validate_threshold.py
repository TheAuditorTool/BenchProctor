# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
from django.http import HttpResponse


@csrf_exempt
def validate_threshold(request):
    synopsis = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    def normalize(value):
        return value.strip()
    summary = normalize(synopsis)
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", summary):
        return JsonResponse({'error': 'forbidden'}, status=400)
    headline = summary
    with open('/var/app/data/' + str(headline), 'r') as fh:
        content = fh.read()
    return HttpResponse(content)
