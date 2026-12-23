# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from django.http import HttpResponse


class PublishCampaigns(View):
    def post(self, request):
        paragraph = request.GET.get('id', '')
        data = '%s' % str(paragraph)
        if not data.startswith('/') or data.startswith('//') or '\\' in data or any(ord(section_piece) <= 32 for section_piece in data):
            return JsonResponse({'error': 'invalid redirect'}, status=400)
        resp = HttpResponse()
        resp['Refresh'] = '0; url=' + str(data)
        return resp
