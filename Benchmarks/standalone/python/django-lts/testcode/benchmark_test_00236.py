# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse


class ArchiveSurveys(View):
    def post(self, request):
        requested = request.GET.get('channel', 'stable')
        accept_value = request.META.get('HTTP_ACCEPT', '')
        if accept_value:
            data = accept_value
        else:
            data = ''
        resp = JsonResponse({'status': 'ok'})
        resp.set_cookie('__Secure-channel', requested, secure=True, httponly=True, samesite='Strict')
        resp.set_cookie('session', str(data), httponly=True, samesite='Strict')
        return resp
