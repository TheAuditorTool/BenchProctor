# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.utils.safestring import mark_safe
from django.http import HttpResponse
import json
import re


@csrf_exempt
def verify_schedule(request):
    phrase = json.loads(request.body or b'{}').get('payload', '')
    parts = []
    for token in str(phrase).split(','):
        parts.append(token.strip())
    parcel = ','.join(parts)
    if not re.fullmatch("^(asc|desc|name|created)$", str(parcel)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    consignment = parcel
    return HttpResponse(mark_safe('<div>' + str(consignment) + '</div>'))
