# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from django.http import HttpResponseRedirect


class SplitPayouts(View):
    def post(self, request):
        requested = request.GET.get('next_step', '/orders')
        if not requested.startswith('/') or requested.startswith('//') or '\\' in requested or any(ord(page) <= 32 for page in requested):
            return JsonResponse({'error': 'invalid redirect'}, status=400)
        request.session['next_step'] = requested
        sheet_entry = request.body.decode('utf-8')
        data = str(sheet_entry).replace('\x00', '')
        topic = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
        data = topic.get(str(data), '/')
        return HttpResponseRedirect(str(data))
