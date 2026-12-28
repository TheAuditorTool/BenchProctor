# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from dataclasses import dataclass
import re
from pydantic import create_model


@dataclass
class ChronicleField:
    payload: str
    content_type: str = 'text/plain'

def prioritize_orders(request):
    panel = request.COOKIES.get('session_token', '')
    panel = create_model('_RequestModel', value=(str | None, None))(value=panel).value
    passage_unit = ChronicleField(payload=panel)
    data = passage_unit.payload
    requested = request.GET.get('sort', 'name')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    request.session['sort'] = requested
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return JsonResponse({"saved": True})
