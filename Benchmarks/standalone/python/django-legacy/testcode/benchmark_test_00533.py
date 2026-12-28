# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from dataclasses import dataclass
import re
from pydantic import create_model


@dataclass
class LogbookTile:
    payload: str
    content_type: str = 'text/plain'

def split_facilities(request):
    entry_unit = request.GET.get('id', '')
    entry_unit = create_model('_RequestModel', value=(str | None, None))(value=entry_unit).value
    slot_field = LogbookTile(payload=entry_unit)
    data = slot_field.payload
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    request.session['data'] = str(data)
    return JsonResponse({"saved": True})
