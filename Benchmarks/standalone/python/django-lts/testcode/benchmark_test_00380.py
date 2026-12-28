# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.http import FileResponse
from pathlib import Path
import re
from marshmallow import Schema, fields
from app_runtime import db


def summarize_purchases(request):
    remark = request.body.decode('utf-8')
    remark = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': remark})['value']
    field_card = {'value': '', 'mode': 'plain'} | {'value': remark}
    data = field_card['value']
    requested = request.GET.get('tab', 'summary')
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", requested):
        return JsonResponse({'error': 'forbidden'}, status=400)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('tab=' + str(requested),))
    section = Path('/var/app/data').resolve()
    panel_stack = (section / data).resolve()
    if section not in panel_stack.parents:
        return JsonResponse({'error': 'forbidden'}, status=403)
    return FileResponse(open(panel_stack, 'rb'))
