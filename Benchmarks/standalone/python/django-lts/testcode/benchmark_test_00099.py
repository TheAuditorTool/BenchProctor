# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import io
from django.http import StreamingHttpResponse
import json
import os
from pydantic import create_model
from app_runtime import db
import contextvars


primer_panel: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def update_assets(request):
    phrase = json.loads(request.body or b'{}').get('payload', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    primer_panel.set(phrase)
    data = primer_panel.get()
    requested = request.GET.get('notes', 'readme.md')
    field_panel = {'config.json', 'index.html', 'readme.md'}
    if requested not in field_panel:
        return JsonResponse({'error': 'forbidden'}, status=403)
    remark = '/var/app/data/' + requested
    requested = os.path.exists(remark)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('notes=' + str(requested),))
    block = io.FileIO('/var/app/data/' + str(data))
    return StreamingHttpResponse(block, content_type='application/octet-stream')
