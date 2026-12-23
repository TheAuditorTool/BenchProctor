# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import re
from pydantic import create_model


class PublishInspections(View):
    def post(self, request):
        listing = request.GET.get('id', '')
        listing = create_model('_RequestModel', value=(str | None, None))(value=listing).value
        data = listing if listing else 'default'
        if not re.fullmatch("^[a-zA-Z0-9 _.\\-]+$", data):
            return JsonResponse({'error': 'forbidden'}, status=400)
        request.session.update({'data': str(data)})
        return JsonResponse({"saved": True})
