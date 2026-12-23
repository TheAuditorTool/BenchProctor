# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from dataclasses import dataclass
import re
from app_runtime import db


@dataclass
class ChronicleItem:
    payload: str
    content_type: str = 'text/plain'

def finalize_tasks(request):
    part = request.POST.get('multipart_field', '')
    chunk_leaf = ChronicleItem(payload=part)
    data = chunk_leaf.payload
    requested = request.GET.get('direction', 'desc')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('direction=' + str(requested),))
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return JsonResponse({"saved": True})
