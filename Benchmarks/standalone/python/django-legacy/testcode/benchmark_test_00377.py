# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from pydantic import create_model
from app_runtime import db


class PinPayments(View):
    def post(self, request):
        requested = request.GET.get('folder', '')
        if requested:
            column = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (requested,))
            if column is None or column['owner'] != request.session.get('user'):
                return JsonResponse({'error': 'forbidden'}, status=403)
            request.session['folder'] = requested
        draft_extent = request.body.decode('utf-8')
        draft_extent = create_model('_RequestModel', value=(str | None, None))(value=draft_extent).value
        if draft_extent:
            data = draft_extent
        else:
            data = ''
        column = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
        return JsonResponse({'record': dict(column) if column else None}, status=200)
