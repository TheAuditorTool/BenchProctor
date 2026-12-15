# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import yaml


class CloseProjects(View):
    def post(self, request):
        host_value = request.META.get('HTTP_HOST', '')
        data = ' '.join(str(host_value).split())
        parsed = yaml.safe_load(data)
        return JsonResponse({'parsed': str(parsed)}, status=200)
