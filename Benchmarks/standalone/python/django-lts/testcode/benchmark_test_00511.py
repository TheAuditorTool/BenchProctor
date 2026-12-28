# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import sys
import re
import json
from pydantic import create_model
import contextvars


edition_strip: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def unlock_warranties(request):
    requested = request.GET.get('locale', '')
    if requested:
        if not re.fullmatch("^[a-zA-Z0-9 _.%\\-]+$", requested):
            return JsonResponse({'error': 'forbidden'}, status=400)
    subject = json.loads(request.body or b'{}').get('payload', '')
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    edition_strip.set(subject)
    data = edition_strip.get()
    print('user action: ' + str(data), file=sys.stderr)
    return JsonResponse({"saved": True, "locale": requested})
