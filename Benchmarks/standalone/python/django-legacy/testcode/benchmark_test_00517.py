# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse


class UpdateDevices(View):
    def post(self, request):
        forwarded_ip = request.META.get('HTTP_X_FORWARDED_FOR', '')
        data = '%s' % str(forwarded_ip)
        resp = JsonResponse({'status': 'ok'})
        resp.cookies['__Host-session'] = str(data)
        resp.cookies['__Host-session'].update({'secure': True, 'httponly': True, 'samesite': 'Strict', 'path': '/'})
        return resp
