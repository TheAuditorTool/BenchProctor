# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
from pydantic import create_model
from app_runtime import db_conn


def duplicate_packages(request):
    segment = request.META.get('HTTP_ACCEPT', '')
    segment = create_model('_RequestModel', value=(str | None, None))(value=segment).value
    data = '%s' % str(segment)
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(data) + "'")
    return JsonResponse({"saved": True})
