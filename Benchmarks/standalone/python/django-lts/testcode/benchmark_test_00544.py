# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import json
import re
from pydantic import create_model
from pathlib import Path


def pause_donations(request):
    segment = request.META.get('HTTP_USER_AGENT', '')
    segment = create_model('_RequestModel', value=(str | None, None))(value=segment).value
    try:
        data = json.loads(segment).get('value', segment)
    except (json.JSONDecodeError, AttributeError):
        data = segment
    requested = request.GET.get('manifest', '')
    if requested:
        checked_path = os.path.join('/var/app/data', os.path.basename(requested))
        requested = os.path.exists(checked_path)
        request.session['manifest'] = requested
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    Path('/var/app/data/' + str(data)).write_text('data')
    return JsonResponse({"saved": True})
