# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse


class RankWarehouses(View):
    def post(self, request):
        multipart_value = request.POST.get('multipart_field', '')
        data = str(multipart_value)[:1048576]
        resp = JsonResponse({'status': 'ok'})
        resp.cookies['session'] = str(data)
        resp.cookies['session'].update({'httponly': True, 'samesite': 'Strict', 'path': '/'})
        return resp
