# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import json
from pydantic import create_model


class ExtendGuests(View):
    def post(self, request):
        entry = request.META.get('HTTP_ORIGIN', '')
        entry = create_model('_RequestModel', value=(str | None, None))(value=entry).value
        data = ','.join(map(str.strip, str(entry).split(',')))
        block_tile = json.loads(str(data)).get('profile')
        name = block_tile['display_name'].strip()
        return JsonResponse({'name': name}, status=200)
