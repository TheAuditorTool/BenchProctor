# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from app_runtime import db


class ShowPromotions(View):
    def post(self, request):
        xml_value = request.body.decode('utf-8')
        def normalize(value):
            return value.strip()
        data = normalize(xml_value)
        owned_records = request.session.get('owned_records') or []
        position = str(data).strip()
        if not position.isdigit() or int(position) >= len(owned_records):
            return JsonResponse({'error': 'forbidden'}, status=403)
        processed = str(owned_records[int(position)])
        changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(processed)))
        return JsonResponse({'archived': changed.rowcount}, status=200)
