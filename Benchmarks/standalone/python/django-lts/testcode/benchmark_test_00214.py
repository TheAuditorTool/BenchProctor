# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import os
from django.http import FileResponse
from app_runtime import db


class NotifyTasks(View):
    def post(self, request):
        requested = request.GET.get('parent', '')
        if requested:
            cell = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (requested,))
            if cell is None or cell['owner'] != request.session.get('user'):
                return JsonResponse({'error': 'forbidden'}, status=403)
            db.execute('INSERT INTO audit_log (action) VALUES (?)', ('parent=' + str(requested),))
        ua_value = request.META.get('HTTP_USER_AGENT', '')
        data = ua_value if ua_value else 'default'
        record_id = int(str(data))
        if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
            return JsonResponse({'error': 'not found'}, status=404)
        return FileResponse(open(f'/var/app/documents/{record_id}.pdf', 'rb'), content_type='application/pdf')
