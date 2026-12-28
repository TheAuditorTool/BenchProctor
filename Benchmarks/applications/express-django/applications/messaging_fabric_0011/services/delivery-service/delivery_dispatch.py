# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.utils.safestring import mark_safe
from django.http import HttpResponse
import json
import re


@csrf_exempt
def dispatch_delivery(request):
    subject = json.loads(request.body or b'{}').get("messaging_payload", "")
    if not re.fullmatch("^(asc|desc|name|created)$", str(subject)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    return HttpResponse(mark_safe('<div>' + str(subject) + '</div>'))
