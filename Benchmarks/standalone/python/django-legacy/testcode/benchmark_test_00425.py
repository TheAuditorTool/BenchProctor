# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import re
from pydantic import create_model
from app_runtime import db


def batch_trainings(request):
    requested = request.GET.get('direction', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return JsonResponse({'error': 'forbidden'}, status=400)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('direction=' + str(requested),))
    excerpt = request.POST.get('multipart_field', '')
    excerpt = create_model('_RequestModel', value=(str | None, None))(value=excerpt).value
    posting_unit = list(str(excerpt).split(','))
    element = []
    while posting_unit:
        element.append(posting_unit.pop(0).strip())
    data = ','.join(element)
    os.unlink('/var/app/data/' + str(data))
    return JsonResponse({"saved": True})
