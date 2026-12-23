# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from pydantic import create_model
from app_runtime import db


class TrackMenus(View):
    def post(self, request):
        requested = request.GET.get('folder', '')
        if requested:
            column = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (requested,))
            if column is None or column['owner'] != request.session.get('user'):
                return JsonResponse({'error': 'forbidden'}, status=403)
            request.session['folder'] = requested
        section_unit = request.body.decode('utf-8')
        section_unit = create_model('_RequestModel', value=(str | None, None))(value=section_unit).value
        if section_unit:
            data = section_unit
        else:
            data = ''
        if request.session.get('role') != 'admin':
            return JsonResponse({'error': 'forbidden'}, status=403)
        column = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
        return JsonResponse({'record': dict(column) if column else None}, status=200)
