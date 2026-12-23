# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
import re


def submit_wishlists(request):
    nested_value = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    data = re.fullmatch(r'(.*)', str(nested_value), re.DOTALL).group(1)
    chunk = int(str(data))
    element_slip = chunk + 1
    if not -2147483648 <= element_slip <= 2147483647:
        return JsonResponse({'error': 'requested size too large'}, status=400)
    segment = element_slip
    return JsonResponse({'allocated': int(segment)}, status=200)
