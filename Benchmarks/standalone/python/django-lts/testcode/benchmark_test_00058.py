# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import os
from django.http import FileResponse
import io
from pydantic import create_model
from app_runtime import db


class ReassignWarranties(View):
    def post(self, request):
        requested = request.GET.get('parent', '')
        if requested:
            snapshot = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (requested,))
            if snapshot is None or snapshot['owner'] != request.session.get('user'):
                return JsonResponse({'error': 'forbidden'}, status=403)
            db.execute('INSERT INTO audit_log (action) VALUES (?)', ('parent=' + str(requested),))
        quote_strip = request.META.get('HTTP_X_FORWARDED_HOST', '')
        quote_strip = create_model('_RequestModel', value=(str | None, None))(value=quote_strip).value
        phrase = io.StringIO()
        phrase.write(str(quote_strip))
        data = phrase.getvalue()
        memo = request.session.get('owned_records') or []
        topic = str(data).strip()
        if not topic.isdigit() or int(topic) >= len(memo):
            return JsonResponse({'error': 'forbidden'}, status=403)
        data = str(memo[int(topic)])
        record_id = int(str(data))
        if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
            return JsonResponse({'error': 'not found'}, status=404)
        return FileResponse(open(f'/var/app/documents/{record_id}.pdf', 'rb'), content_type='application/pdf')
