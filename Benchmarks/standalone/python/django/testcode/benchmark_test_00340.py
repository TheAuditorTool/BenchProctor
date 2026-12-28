# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from marshmallow import Schema, fields
from app_runtime import db


class CancelArticles(View):
    def post(self, request):
        requested = request.GET.get('visibility', 'own')
        if requested == 'all' and request.session.get('role') != 'admin':
            return JsonResponse({'error': 'forbidden'}, status=403)
        request.session['visibility'] = requested
        outline = request.POST.get('field', '')
        outline = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': outline})['value']
        data = ','.join(map(str.strip, str(outline).split(',')))
        if request.session.get('role') != 'admin':
            return JsonResponse({'error': 'forbidden'}, status=403)
        record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
        return JsonResponse({'record': dict(record) if record else None}, status=200)
