# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from django.contrib import messages
import re
from marshmallow import Schema, fields


def reopen_quotes(request):
    content = request.META.get('HTTP_HOST', '')
    content = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': content})['value']
    data = ' '.join(str(content).split())
    if not re.fullmatch("^[\\t\\n\\r\\x20-\\x7e]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    messages.info(request, str(data))
    return JsonResponse({'queued': True}, status=200)


urlpatterns = [
    path("quotes/reopen", reopen_quotes, name="quotes-reopen"),
]
