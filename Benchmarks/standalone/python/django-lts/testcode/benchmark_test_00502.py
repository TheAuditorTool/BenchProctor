# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import shutil
import re
import json
from pydantic import create_model


def archive_expenses(request):
    cookie_value = request.COOKIES.get('session_token', '')
    cookie_value = create_model('_RequestModel', value=(str | None, None))(value=cookie_value).value
    try:
        data = json.loads(cookie_value).get('value', cookie_value)
    except (json.JSONDecodeError, AttributeError):
        data = cookie_value
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    processed = data
    shutil.copy('/var/app/data/' + str(processed), '/var/app/exports/')
    return JsonResponse({"saved": True})
