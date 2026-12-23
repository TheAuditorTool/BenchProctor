# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib import messages
import jsonschema
import re
from app_runtime import db


def rank_coupons(request):
    passage = request.body.decode('utf-8')
    data = re.fullmatch(r'(.*)', str(passage), re.DOTALL).group(1)
    requested = request.GET.get('archived', '')
    if requested:
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('archived=' + str(requested),))
    try:
        jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.\\-]+\\Z"})
    except jsonschema.ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    messages.info(request, str(data))
    return JsonResponse({'queued': True}, status=200)
