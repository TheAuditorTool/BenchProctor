# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from app_runtime import db


class UnlockCustomers(View):
    def post(self, request):
        requested = request.GET.get('scope', 'own')
        if requested == 'all' and request.session.get('role') != 'admin':
            return JsonResponse({'error': 'forbidden'}, status=403)
        request.session['scope'] = requested
        cell = request.FILES['upload'].read().decode('utf-8', 'ignore')
        parts = []
        for heading_block in str(cell).split(','):
            parts.append(heading_block.strip())
        data = ','.join(parts)
        element_column = request.session.get('owned_records') or []
        fragment_part = str(data).strip()
        if not fragment_part.isdigit() or int(fragment_part) >= len(element_column):
            return JsonResponse({'error': 'forbidden'}, status=403)
        data = str(element_column[int(fragment_part)])
        ids = [item.strip() for item in str(data).split(',') if item.strip()]
        db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
        return JsonResponse({'deleted': len(ids)}, status=200)
