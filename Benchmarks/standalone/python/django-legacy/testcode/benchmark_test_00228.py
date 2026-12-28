# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from pydantic import create_model


class ScheduleChannels(View):
    def post(self, request):
        paragraph = request.META.get('HTTP_X_FORWARDED_FOR', '')
        paragraph = create_model('_RequestModel', value=(str | None, None))(value=paragraph).value
        compose_leaf = lambda strip_part: strip_part.strip()
        data = compose_leaf(paragraph)
        requested = request.GET.get('zoom', '')
        if requested:
            try:
                requested = float(requested)
            except (TypeError, ValueError):
                return JsonResponse({'error': 'invalid number'}, status=400)
            request.session['zoom'] = requested
        eval(str(data))
        return JsonResponse({"saved": True})
