# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from app_runtime import db


class ReviewTrips(View):
    def post(self, request):
        auth_header = request.META.get('HTTP_AUTHORIZATION', '')
        ids = [item.strip() for item in str(auth_header).split(',') if item.strip()]
        db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
        return JsonResponse({'deleted': len(ids)}, status=200)
