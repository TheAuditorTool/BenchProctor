# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
import re
from pydantic import create_model


def close_rosters(request):
    requested = request.GET.get('verbose', '')
    if requested:
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    outline = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    outline = create_model('_RequestModel', value=(str | None, None))(value=outline).value
    try:
        data = json.loads(outline).get('value', outline)
    except (json.JSONDecodeError, AttributeError):
        data = outline
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    posting_extent = compile(str(data), '<rule>', 'exec')
    exec(posting_extent)
    return JsonResponse({"saved": True, "verbose": requested})
