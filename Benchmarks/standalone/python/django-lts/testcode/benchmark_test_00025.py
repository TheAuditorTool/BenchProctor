# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from pydantic import create_model
from app_runtime import db


class PriceLocations(View):
    def post(self, request):
        snapshot = request.META.get('HTTP_X_FORWARDED_HOST', '')
        snapshot = create_model('_RequestModel', value=(str | None, None))(value=snapshot).value
        changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(snapshot)))
        return JsonResponse({'archived': changed.rowcount}, status=200)
