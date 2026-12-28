# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
import re
from pydantic import create_model


def show_quotes(request):
    requested = request.GET.get('archived', '')
    if requested:
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
        request.session['archived'] = requested
    page = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    page = create_model('_RequestModel', value=(str | None, None))(value=page).value
    data = str(page).replace('\x00', '')
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    data = {'asc': 'sorted([3, 1, 2])', 'desc': 'sorted([3, 1, 2], reverse=True)', 'name': "'name'.title()", 'created': "len('created')"}[str(data)]
    exec(str(data))
    return JsonResponse({"saved": True})
