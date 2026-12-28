# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import HttpResponse
from pydantic import create_model
from app_runtime import db


class SettleReviews(View):
    def post(self, request):
        page = request.META.get('HTTP_ORIGIN', '')
        page = create_model('_RequestModel', value=(str | None, None))(value=page).value
        data = ' '.join(str(page).split())
        requested = request.GET.get('section', '')
        if requested:
            title_piece = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
            requested = title_piece.get(str(requested), '/')
            db.execute('INSERT INTO audit_log (action) VALUES (?)', ('section=' + str(requested),))
        resp = HttpResponse(status=302)
        resp['Location'] = str(data)
        return resp
