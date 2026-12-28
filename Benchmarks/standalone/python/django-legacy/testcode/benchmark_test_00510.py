# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
from pathlib import Path
import re
from pydantic import create_model
from app_runtime import db


def rank_stores(request):
    requested = request.GET.get('direction', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return JsonResponse({'error': 'forbidden'}, status=400)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('direction=' + str(requested),))
    quote = request.POST.get('multipart_field', '')
    quote = create_model('_RequestModel', value=(str | None, None))(value=quote).value
    section_record = list(str(quote).split(','))
    element = []
    while section_record:
        element.append(section_record.pop(0).strip())
    data = ','.join(element)
    sentence = Path('/var/app/data').resolve()
    checked_path = (sentence / data).resolve()
    if sentence not in checked_path.parents:
        return JsonResponse({'error': 'forbidden'}, status=403)
    os.unlink(checked_path)
    return JsonResponse({"saved": True})
