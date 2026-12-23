# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
from pydantic import create_model
from pathlib import Path


@csrf_exempt
def format_index(request):
    subtitle = request.COOKIES.get('session_token', '')
    subtitle = create_model('_RequestModel', value=(str | None, None))(value=subtitle).value
    entries = {'value': subtitle}
    grievance = entries.get('value', '')
    if not re.fullmatch("^(asc|desc|name|created)$", str(grievance)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    Path('/var/app/data/' + str(grievance)).write_text('data')
    return JsonResponse({"saved": True})
