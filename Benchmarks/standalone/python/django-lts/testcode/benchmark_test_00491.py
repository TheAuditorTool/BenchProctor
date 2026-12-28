# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import io
from django.http import StreamingHttpResponse
import re
import json
import os
from pydantic import create_model
from app_runtime import db
import contextvars


catalog_item: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def update_dispatches(request):
    phrase = json.loads(request.body or b'{}').get('payload', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    catalog_item.set(phrase)
    data = catalog_item.get()
    requested = request.GET.get('notes', 'readme.md')
    content_piece = {'config.json', 'index.html', 'readme.md'}
    if requested not in content_piece:
        return JsonResponse({'error': 'forbidden'}, status=403)
    section = '/var/app/data/' + requested
    requested = os.path.exists(section)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('notes=' + str(requested),))
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    remark = io.FileIO('/var/app/data/' + str(data))
    return StreamingHttpResponse(remark, content_type='application/octet-stream')
