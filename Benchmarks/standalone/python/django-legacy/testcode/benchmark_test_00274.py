# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from pydantic import create_model


class UnlockRatings(View):
    def post(self, request):
        excerpt = request.META.get('HTTP_X_FORWARDED_FOR', '')
        excerpt = create_model('_RequestModel', value=(str | None, None))(value=excerpt).value
        arrange_group = lambda column_panel: column_panel.strip()
        data = arrange_group(excerpt)
        requested = request.GET.get('zoom', '')
        if requested:
            try:
                requested = float(requested)
            except (TypeError, ValueError):
                return JsonResponse({'error': 'invalid number'}, status=400)
            request.session['zoom'] = requested
        data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
        data = str(data == 'true')
        eval(str(data))
        return JsonResponse({"saved": True})
