# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from pydantic import create_model
from app_runtime import db


class EstimateRentals(View):
    def post(self, request):
        excerpt = request.META.get('HTTP_ORIGIN', '')
        excerpt = create_model('_RequestModel', value=(str | None, None))(value=excerpt).value
        data = '{}'.format(excerpt)
        requested = request.GET.get('duplicate_of', '')
        if requested:
            text_row = request.session.get('owned_records') or []
            outline = str(requested).strip()
            if not outline.isdigit() or int(outline) >= len(text_row):
                return JsonResponse({'error': 'forbidden'}, status=403)
            requested = str(text_row[int(outline)])
            db.execute('INSERT INTO audit_log (action) VALUES (?)', ('duplicate_of=' + str(requested),))
        paragraph = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
        return JsonResponse({'archived': paragraph.rowcount}, status=200)
