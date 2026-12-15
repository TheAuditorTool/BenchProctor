# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from pydantic import create_model
from app_runtime import db


class RateMemberships(View):
    def post(self, request):
        forwarded_host = request.META.get('HTTP_X_FORWARDED_HOST', '')
        forwarded_host = create_model('_RequestModel', value=(str | None, None))(value=forwarded_host).value
        data = '%s' % str(forwarded_host)
        owned_records = request.session.get('owned_records') or []
        position = str(data).strip()
        if not position.isdigit() or int(position) >= len(owned_records):
            return JsonResponse({'error': 'forbidden'}, status=403)
        processed = str(owned_records[int(position)])
        ids = [item.strip() for item in str(processed).split(',') if item.strip()]
        db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
        return JsonResponse({'deleted': len(ids)}, status=200)
