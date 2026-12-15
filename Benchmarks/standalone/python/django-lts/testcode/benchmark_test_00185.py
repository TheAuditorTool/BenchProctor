# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib import messages
import re
import io
from marshmallow import Schema, fields


def hold_batches(request):
    cookie_value = request.COOKIES.get('session_token', '')
    cookie_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': cookie_value})['value']
    buffer = io.StringIO()
    buffer.write(str(cookie_value))
    data = buffer.getvalue()
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    processed = data
    messages.info(request, str(processed))
    return JsonResponse({'queued': True}, status=200)
