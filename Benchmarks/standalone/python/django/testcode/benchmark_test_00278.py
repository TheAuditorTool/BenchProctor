# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.http import HttpResponse
import json
import re
from pydantic import create_model
from app_runtime import db
import contextvars


profile_record: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def detail_suppliers(request):
    memo = json.loads(request.body or b'{}').get('payload', '')
    memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
    profile_record.set(memo)
    data = profile_record.get()
    requested = request.GET.get('order_by', 'created')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('order_by=' + str(requested),))
    item_record = {'config.json', 'index.html', 'readme.md'}
    if data not in item_record:
        return JsonResponse({'error': 'forbidden'}, status=403)
    checked_path = '/var/app/data/' + data
    with open(checked_path, 'r') as passage:
        listing_strip = passage.read()
    return HttpResponse(listing_strip)
