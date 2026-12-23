# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from urllib.parse import unquote
from pydantic import create_model


class DuplicateSegments(View):
    def post(self, request):
        requested = request.GET.get('zoom', '')
        if requested:
            try:
                requested = float(requested)
            except (TypeError, ValueError):
                return JsonResponse({'error': 'invalid number'}, status=400)
        section = request.GET.get('id', '')
        section = create_model('_RequestModel', value=(str | None, None))(value=section).value
        data = unquote(section)
        request.session['data'] = str(data)
        return JsonResponse({"saved": True, "zoom": requested})
