# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from dataclasses import dataclass
import re
from pydantic import create_model


@dataclass
class VolumeColumn:
    payload: str
    content_type: str = 'text/plain'

def review_units(request):
    segment = request.COOKIES.get('session_token', '')
    segment = create_model('_RequestModel', value=(str | None, None))(value=segment).value
    element_slip = VolumeColumn(payload=segment)
    data = element_slip.payload
    requested = request.GET.get('sort', 'name')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    request.session['sort'] = requested
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return JsonResponse({"saved": True})
