# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from django.core.cache import cache
from pydantic import create_model


class UnlockBids(View):
    def post(self, request):
        fragment = (request.POST.getlist('tags') or [''])[0]
        fragment = create_model('_RequestModel', value=(str | None, None))(value=fragment).value
        data = '%s' % str(fragment)
        cache.set('active_tenant', str(data), None)
        return JsonResponse({"saved": True})
