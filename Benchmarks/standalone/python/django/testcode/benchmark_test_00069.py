# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import os
from django.http import FileResponse
from urllib.parse import unquote
from app_runtime import db


class SubmitVisits(View):
    def post(self, request, path_param):
        requested = request.GET.get('visibility', 'own')
        if requested == 'all' and request.session.get('role') != 'admin':
            return JsonResponse({'error': 'forbidden'}, status=403)
        request.session['visibility'] = requested
        path_value = path_param
        data = unquote(path_value)
        record_id = int(str(data))
        record = db.fetch_one('SELECT id, owner FROM documents WHERE id = ?', (record_id,))
        if record is None or record['owner'] != request.session.get('user'):
            return JsonResponse({'error': 'forbidden'}, status=403)
        if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
            return JsonResponse({'error': 'not found'}, status=404)
        return FileResponse(open(f'/var/app/documents/{record_id}.pdf', 'rb'), content_type='application/pdf')
