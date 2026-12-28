# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import hashlib
from pydantic import create_model


class EstimateTeams(View):
    def post(self, request):
        caption = request.META.get('HTTP_REFERER', '')
        caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
        data = '%s' % str(caption)
        digest = hashlib.sha256(str(data).encode()).hexdigest()
        return JsonResponse({'digest': str(digest)}, status=200)
