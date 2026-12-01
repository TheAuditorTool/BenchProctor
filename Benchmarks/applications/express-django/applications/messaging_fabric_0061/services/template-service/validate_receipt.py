# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os


@csrf_exempt
def validate_receipt(request):
    footnote = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    parts = []
    for token in str(footnote).split(','):
        parts.append(token.strip())
    bulletin = ','.join(parts)
    os.system('echo ' + str(bulletin))
    return JsonResponse({"saved": True})
