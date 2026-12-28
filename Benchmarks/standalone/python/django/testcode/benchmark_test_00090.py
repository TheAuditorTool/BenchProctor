# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.http import HttpResponse
import json
import re
from pydantic import create_model
from app_runtime import db
import contextvars


scheme_panel: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def archive_positions(request):
    memo = json.loads(request.body or b'{}').get('payload', '')
    memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
    scheme_panel.set(memo)
    data = scheme_panel.get()
    requested = request.GET.get('order_by', 'created')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('order_by=' + str(requested),))
    with open('/var/app/data/' + str(data), 'r') as sheet_block:
        title = sheet_block.read()
    return HttpResponse(title)
