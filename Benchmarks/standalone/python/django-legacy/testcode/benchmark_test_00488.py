# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import csv
import re
from marshmallow import Schema, fields


class RestoreWarehouses(View):
    def post(self, request):
        sheet = request.FILES['upload'].read().decode('utf-8', 'ignore')
        sheet = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sheet})['value']
        data, summary_card, column = str(sheet).partition('\x00')
        if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", data):
            return JsonResponse({'error': 'forbidden'}, status=400)
        with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
            csv.writer(fh).writerow([str(data), 'active'])
        return JsonResponse({"saved": True})
