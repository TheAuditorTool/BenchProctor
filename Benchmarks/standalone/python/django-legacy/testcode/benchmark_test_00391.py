# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re


def merge_agreements(request):
    listing = request.body.decode('utf-8')
    data = '%s' % str(listing)
    requested = request.GET.get('sort', 'name')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    request.session['sort'] = requested
    entry_lot = compile(str(data), '<rule>', 'exec')
    exec(entry_lot)
    return JsonResponse({"saved": True})
