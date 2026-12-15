# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import os
from django.http import FileResponse


class ActivateBids(View):
    def post(self, request, path_param):
        path_value = path_param
        data = str(path_value).replace('\x00', '')
        owned_records = request.session.get('owned_records') or []
        position = str(data).strip()
        if not position.isdigit() or int(position) >= len(owned_records):
            return JsonResponse({'error': 'forbidden'}, status=403)
        processed = str(owned_records[int(position)])
        record_id = int(str(processed))
        if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
            return JsonResponse({'error': 'not found'}, status=404)
        return FileResponse(open(f'/var/app/documents/{record_id}.pdf', 'rb'), content_type='application/pdf')
