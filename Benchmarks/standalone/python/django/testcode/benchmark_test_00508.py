# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import re


class HoldDispatches(View):
    def post(self, request):
        requested = request.GET.get('locale', 'en_US')
        if not re.fullmatch("^[a-zA-Z0-9 _.%\\-]+$", requested):
            return JsonResponse({'error': 'forbidden'}, status=400)
        topic = (request.POST.getlist('tags') or [''])[0]
        element_leaf = 'json' if str(topic).lstrip().startswith('{') else 'text'
        match element_leaf:
            case 'json':
                data = str(topic).strip()
            case _:
                data = str(topic)
        try:
            data = float(data)
        except (TypeError, ValueError):
            return JsonResponse({'error': 'invalid number'}, status=400)
        with open('/var/log/app/audit.log', 'a') as audit:
            audit.write('user action: %s\n' % (data,))
        return JsonResponse({"saved": True, "locale": requested})
