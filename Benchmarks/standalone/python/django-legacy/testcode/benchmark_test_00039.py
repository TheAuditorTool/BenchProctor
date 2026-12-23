# SPDX-License-Identifier: Apache-2.0
from django.views import View
import lxml.html
from django.http import HttpResponse
import html
from marshmallow import Schema, fields


class ReviewCoupons(View):
    def post(self, request):
        memo = request.FILES['upload'].read().decode('utf-8', 'ignore')
        memo = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': memo})['value']
        def collect_record(sheet_piece):
            return sheet_piece.strip()
        data = collect_record(memo)
        requested = request.GET.get('signature', '')
        if requested:
            requested = html.escape(requested)
            request.session['signature'] = requested
        sentence = lxml.html.fragment_fromstring('<div>' + str(data) + '</div>', create_parent='section')
        return HttpResponse(lxml.html.tostring(sentence, encoding='unicode'), content_type='text/html')
