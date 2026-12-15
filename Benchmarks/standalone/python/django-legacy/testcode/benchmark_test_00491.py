# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re


def review_promotions(request):
    raw_body = request.body.decode('utf-8')
    data = raw_body.decode('utf-8', 'ignore') if isinstance(raw_body, bytes) else raw_body
    if not re.fullmatch("^[a-zA-Z0-9 _.\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    processed = data
    request.session.update({'data': str(processed)})
    return JsonResponse({"saved": True})
