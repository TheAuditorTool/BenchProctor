# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re


def unfold_extent(entry):
    def lay_stack():
        return entry.strip()
    return lay_stack

def rank_terms(request):
    sample_strip = request.body.decode('utf-8')
    card = unfold_extent(sample_strip)
    data = card()
    if not re.fullmatch("^[a-zA-Z0-9 _.\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    request.session.update({'data': str(data)})
    return JsonResponse({"saved": True})
