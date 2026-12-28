# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from urllib.parse import unquote
from django.utils.safestring import mark_safe
from django.http import HttpResponse
import re
from marshmallow import Schema, fields


@csrf_exempt
def fetch_config(request):
    memo = request.COOKIES.get('session_token', '')
    memo = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': memo})['value']
    verdict = unquote(memo)
    if not re.fullmatch("^(asc|desc|name|created)$", str(verdict)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    return HttpResponse(mark_safe('<div>' + str(verdict) + '</div>'))
