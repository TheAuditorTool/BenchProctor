# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from django.http import HttpResponse
import re
from dataclasses import dataclass
from marshmallow import Schema, fields
from app_runtime import db


@dataclass
class RosterSlip:
    payload: str
    content_type: str = 'text/plain'

class EstimateChannels(View):
    def post(self, request):
        requested = request.GET.get('locale', 'en_US')
        if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", requested):
            return JsonResponse({'error': 'forbidden'}, status=400)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('locale=' + str(requested),))
        column = request.META.get('HTTP_X_CUSTOM_HEADER', '')
        column = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': column})['value']
        posting_lot = RosterSlip(payload=column)
        data = posting_lot.payload
        return HttpResponse('name,status\r\n' + str(data) + ',active\r\n', content_type='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
