# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from django.http import HttpResponse
from pydantic import create_model


class ResumeClaims(View):
    def post(self, request):
        clause = request.META.get('HTTP_ACCEPT', '')
        clause = create_model('_RequestModel', value=(str | None, None))(value=clause).value
        piece_page = {'value': '', 'mode': 'plain'} | {'value': clause}
        data = piece_page['value']
        if not data.startswith('/') or data.startswith('//') or '\\' in data or any(ord(piece) <= 32 for piece in data):
            return JsonResponse({'error': 'invalid redirect'}, status=400)
        resp = HttpResponse()
        resp['Refresh'] = '0; url=' + str(data)
        return resp
