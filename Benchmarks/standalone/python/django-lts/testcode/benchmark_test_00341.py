# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import sys
import jsonschema
import re
import json
from pydantic import create_model
import contextvars


itinerary_extent: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def prioritize_tickets(request):
    requested = request.GET.get('locale', '')
    if requested:
        if not re.fullmatch("^[a-zA-Z0-9 _.%\\-]+$", requested):
            return JsonResponse({'error': 'forbidden'}, status=400)
    quote = json.loads(request.body or b'{}').get('payload', '')
    quote = create_model('_RequestModel', value=(str | None, None))(value=quote).value
    itinerary_extent.set(quote)
    data = itinerary_extent.get()
    try:
        jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.%\\-]+\\Z"})
    except jsonschema.ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    print('user action: ' + str(data), file=sys.stderr)
    return JsonResponse({"saved": True, "locale": requested})
