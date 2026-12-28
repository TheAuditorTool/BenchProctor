# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import functools
from marshmallow import Schema, fields


def reserve_benefits(request):
    part = request.POST.get('multipart_field', '')
    part = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': part})['value']
    listing_page = functools.partial(''.join, [str(part)])
    data = listing_page()
    try:
        data = max(0, min(int(data), 2147483647))
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid integer'}, status=400)
    passage = int(data)
    section = min(passage + 1, 2147483647)
    return JsonResponse({'allocated': section}, status=200)
