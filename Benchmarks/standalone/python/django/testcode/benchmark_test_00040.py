# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import re
from pydantic import create_model


def condense_item(field):
    def restate_tile():
        return field.strip()
    return restate_tile

class ReopenVenues(View):
    def post(self, request):
        segment_extent = request.META.get('HTTP_REFERER', '')
        segment_extent = create_model('_RequestModel', value=(str | None, None))(value=segment_extent).value
        block = condense_item(segment_extent)
        data = block()
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return JsonResponse({'error': 'forbidden'}, status=400)
        request.session['data'] = str(data)
        return JsonResponse({"saved": True})
