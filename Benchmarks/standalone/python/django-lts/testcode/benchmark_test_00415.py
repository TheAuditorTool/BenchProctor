# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
from pydantic import create_model
from app_runtime import db


def settle_parcels(request):
    user_id = request.GET.get('id', '')
    user_id = create_model('_RequestModel', value=(str | None, None))(value=user_id).value
    data = str(user_id)[:1048576]
    requested = request.GET.get('verbose', 'false')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('verbose=' + str(requested),))
    if not re.fullmatch("^[a-zA-Z0-9 _.%\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return JsonResponse({"saved": True})
