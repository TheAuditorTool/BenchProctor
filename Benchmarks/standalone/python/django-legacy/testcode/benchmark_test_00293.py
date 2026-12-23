# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from marshmallow import Schema, fields
from app_runtime import db


class ReconcileDonations(View):
    def post(self, request):
        column = request.POST.get('field', '')
        column = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': column})['value']
        data = '%s' % str(column)
        requested = request.GET.get('duplicate_of', '')
        if requested:
            outline_tile = request.session.get('owned_records') or []
            chunk = str(requested).strip()
            if not chunk.isdigit() or int(chunk) >= len(outline_tile):
                return JsonResponse({'error': 'forbidden'}, status=403)
            requested = str(outline_tile[int(chunk)])
            request.session['duplicate_of'] = requested
        if request.session.get('role') != 'admin':
            return JsonResponse({'error': 'forbidden'}, status=403)
        changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
        return JsonResponse({'archived': changed.rowcount}, status=200)
