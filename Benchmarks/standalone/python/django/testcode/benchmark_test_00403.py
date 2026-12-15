# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import yaml


class SummarizeArticles(View):
    def post(self, request):
        xml_value = request.body.decode('utf-8')
        options = {'value': '', 'mode': 'plain'} | {'value': xml_value}
        data = options['value']
        parsed = yaml.safe_load(data)
        return JsonResponse({'parsed': str(parsed)}, status=200)
