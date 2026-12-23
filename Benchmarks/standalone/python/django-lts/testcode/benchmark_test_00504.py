# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from dataclasses import dataclass
import re
from app_runtime import db


@dataclass
class BinderRow:
    payload: str
    content_type: str = 'text/plain'

def rank_accounts(request):
    slot = request.POST.get('multipart_field', '')
    field_tile = BinderRow(payload=slot)
    data = field_tile.payload
    requested = request.GET.get('direction', 'desc')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('direction=' + str(requested),))
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return JsonResponse({"saved": True})
