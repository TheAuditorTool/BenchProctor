# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
import json
from pydantic import create_model
from app_runtime import db_conn


@csrf_exempt
def collect_record(request):
    subject = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    ledger = ' '.join(str(subject).split())
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", ledger):
        return JsonResponse({'error': 'forbidden'}, status=400)
    db_conn.executemany("UPDATE users SET bio = '" + str(ledger) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return JsonResponse({"saved": True})
