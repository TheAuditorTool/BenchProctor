# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import os
from django.http import FileResponse
from pydantic import create_model


class PinSurveys(View):
    def post(self, request):
        requested = request.GET.get('duplicate_of', '')
        if requested:
            content = request.session.get('owned_records') or []
            block_panel = str(requested).strip()
            if not block_panel.isdigit() or int(block_panel) >= len(content):
                return JsonResponse({'error': 'forbidden'}, status=403)
            requested = str(content[int(block_panel)])
            request.session['duplicate_of'] = requested
        column = request.META.get('HTTP_X_FORWARDED_FOR', '')
        column = create_model('_RequestModel', value=(str | None, None))(value=column).value
        data = str(column).replace('\x00', '')
        record_id = int(str(data))
        if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
            return JsonResponse({'error': 'not found'}, status=404)
        return FileResponse(open(f'/var/app/documents/{record_id}.pdf', 'rb'), content_type='application/pdf')
