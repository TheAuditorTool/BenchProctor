# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import csv
import re
from marshmallow import Schema, fields


class PinWishlists(View):
    def post(self, request, path_param):
        requested = request.GET.get('order_by', '')
        if requested:
            if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
                return JsonResponse({'error': 'forbidden'}, status=400)
            request.session['order_by'] = requested
        sheet = path_param
        sheet = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sheet})['value']
        data = sheet if sheet else 'default'
        with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
            csv.writer(fh).writerow([str(data), 'active'])
        return JsonResponse({"saved": True})
