# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from app_runtime import db


class CreateBadges(View):
    def post(self, request):
        xml_value = request.body.decode('utf-8')
        data, _sep, _rest = str(xml_value).partition('\x00')
        ids = [item.strip() for item in str(data).split(',') if item.strip()]
        db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
        return JsonResponse({'deleted': len(ids)}, status=200)
