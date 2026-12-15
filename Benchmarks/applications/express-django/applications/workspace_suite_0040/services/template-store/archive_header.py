# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import re
from app_runtime import db


@csrf_exempt
def archive_header(request):
    snippet = db.fetch_one('SELECT bio FROM profiles LIMIT 1')['bio']
    pending = list(str(snippet).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    note = ','.join(collected)
    if not re.fullmatch("^(asc|desc|name|created)$", str(note)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    citation = note
    os.unlink('/var/app/data/' + str(citation))
    return JsonResponse({"saved": True})
