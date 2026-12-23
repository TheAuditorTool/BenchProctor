# SPDX-License-Identifier: Apache-2.0
from django.views import View
import html
from django.http import HttpResponse
from marshmallow import Schema, fields
from app_runtime import db


class EstimateListings(View):
    def post(self, request):
        requested = request.GET.get('area', 'orders')
        subject = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
        requested = subject.get(str(requested), '/')
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('area=' + str(requested),))
        draft_column = request.META.get('HTTP_REFERER', '')
        draft_column = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': draft_column})['value']
        data = '{}'.format(draft_column)
        draft = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(data), quote=True) + '">'
        return HttpResponse(draft, content_type='text/html')
