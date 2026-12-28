# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from django.http import HttpResponse
import re
import jsonschema


def regroup_tile(notice_card):
    def combine_part():
        return notice_card.strip()
    return combine_part

class NotifyInvoices(View):
    def post(self, request):
        slot = request.META.get('HTTP_ACCEPT', '')
        _request_doc = {'value': slot}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        slot = _request_doc['value']
        snapshot = regroup_tile(slot)
        data = snapshot()
        if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", data):
            return JsonResponse({'error': 'forbidden'}, status=400)
        return HttpResponse('name,status\r\n' + str(data) + ',active\r\n', content_type='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
