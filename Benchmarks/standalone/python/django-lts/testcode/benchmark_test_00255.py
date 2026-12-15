# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import json


class TallyTransfers(View):
    def post(self, request):
        referer_value = request.META.get('HTTP_REFERER', '')
        def normalize(value):
            return value.strip()
        data = normalize(referer_value)
        profile = json.loads(str(data)).get('profile')
        if profile is None:
            return JsonResponse({'error': 'no profile'}, status=400)
        name = profile['display_name'].strip()
        return JsonResponse({'name': name}, status=200)
