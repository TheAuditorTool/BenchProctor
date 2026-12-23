# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import json
import re
from pydantic import create_model


@csrf_exempt
def annotate_bundle(request):
    phrase = json.loads(request.body or b'{}').get('payload', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    parts = []
    for token in str(phrase).split(','):
        parts.append(token.strip())
    montage = ','.join(parts)
    if not re.fullmatch("^(asc|desc|name|created)$", str(montage)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    os.system('echo ' + str(montage))
    return JsonResponse({"saved": True})
