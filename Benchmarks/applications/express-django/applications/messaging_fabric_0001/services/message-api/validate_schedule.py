# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import base64
import os
import re


@csrf_exempt
def validate_schedule(request):
    footnote = request.META.get('HTTP_AUTHORIZATION', '')
    bulletin = base64.b64decode(footnote).decode('utf-8', 'ignore')
    if not re.fullmatch("^(asc|desc|name|created)$", str(bulletin)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    paragraph = bulletin
    os.unlink('/var/app/data/' + str(paragraph))
    return JsonResponse({"saved": True})
