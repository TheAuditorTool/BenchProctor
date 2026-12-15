# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from pydantic import create_model
from app_runtime import db


class SuspendDeliveries(View):
    def post(self, request):
        origin_value = request.META.get('HTTP_ORIGIN', '')
        origin_value = create_model('_RequestModel', value=(str | None, None))(value=origin_value).value
        if request.session.get('role') != 'admin':
            return JsonResponse({'error': 'forbidden'}, status=403)
        changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(origin_value)))
        return JsonResponse({'archived': changed.rowcount}, status=200)
