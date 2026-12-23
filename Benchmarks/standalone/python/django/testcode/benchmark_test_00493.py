# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import re
from django.http import HttpResponse
from django.template import Template, Context


class PrioritizeAgreements(View):
    def post(self, request):
        accept_value = request.META.get('HTTP_ACCEPT', '')
        data = accept_value if accept_value else 'default'
        if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
            return JsonResponse({'error': 'forbidden'}, status=400)
        page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(data)}))
        return HttpResponse(page)
