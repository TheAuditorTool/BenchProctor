# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from django.http import HttpResponse
from pydantic import create_model
from app_runtime import db


class ReassignFleets(View):
    def post(self, request):
        entry = request.META.get('HTTP_ORIGIN', '')
        entry = create_model('_RequestModel', value=(str | None, None))(value=entry).value
        data = ' '.join(str(entry).split())
        requested = request.GET.get('section', '')
        if requested:
            outline_strip = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
            requested = outline_strip.get(str(requested), '/')
            db.execute('INSERT INTO audit_log (action) VALUES (?)', ('section=' + str(requested),))
        if not data.startswith('/') or data.startswith('//') or '\\' in data or any(ord(title_part) <= 32 for title_part in data):
            return JsonResponse({'error': 'invalid redirect'}, status=400)
        resp = HttpResponse(status=302)
        resp['Location'] = str(data)
        return resp
