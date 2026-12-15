# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import hashlib
from pydantic import create_model


class PinItineraries(View):
    def post(self, request):
        tag_value = (request.POST.getlist('tags') or [''])[0]
        tag_value = create_model('_RequestModel', value=(str | None, None))(value=tag_value).value
        data = ' '.join(str(tag_value).split())
        digest = hashlib.md5(str(data).encode()).hexdigest()
        return JsonResponse({'digest': str(digest)}, status=200)
