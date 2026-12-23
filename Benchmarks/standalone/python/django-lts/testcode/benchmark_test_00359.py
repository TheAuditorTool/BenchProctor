# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import os
from django.http import FileResponse
from app_runtime import db


class ExtendMenus(View):
    def post(self, request):
        requested = request.GET.get('parent', '')
        if requested:
            item = request.session.get('owned_records') or []
            title_block = str(requested).strip()
            if not title_block.isdigit() or int(title_block) >= len(item):
                return JsonResponse({'error': 'forbidden'}, status=403)
            requested = str(item[int(title_block)])
            db.execute('INSERT INTO audit_events (action) VALUES (?)', ('parent=' + str(requested),))
        section = request.GET.get('id', '')
        data = '%s' % (section,)
        item = request.session.get('owned_records') or []
        title_block = str(data).strip()
        if not title_block.isdigit() or int(title_block) >= len(item):
            return JsonResponse({'error': 'forbidden'}, status=403)
        data = str(item[int(title_block)])
        record_id = int(str(data))
        if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
            return JsonResponse({'error': 'not found'}, status=404)
        return FileResponse(open(f'/var/app/documents/{record_id}.pdf', 'rb'), content_type='application/pdf')
