# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
from pydantic import create_model
from app_runtime import db_conn


def approve_departments(request):
    snapshot = request.META.get('HTTP_ACCEPT', '')
    snapshot = create_model('_RequestModel', value=(str | None, None))(value=snapshot).value
    data = '%s' % str(snapshot)
    if not re.fullmatch("^[a-zA-Z0-9 _.#'=;\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(data) + "'")
    return JsonResponse({"saved": True})
