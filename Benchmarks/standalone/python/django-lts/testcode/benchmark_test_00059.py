# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re


def batch_receipts(request):
    snapshot = request.body.decode('utf-8')
    if not re.fullmatch("^(asc|desc|name|created)$", str(snapshot)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    request.session.update({'data': str(snapshot)})
    return JsonResponse({"saved": True})
