# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import csv


class ReassignFacilities(View):
    def post(self, request):
        topic = request.body.decode('utf-8')
        match {'value': topic}:
            case {'value': data}:
                pass
        entry_unit = str(data)
        if entry_unit[:1] in ('=', '+', '-', '@', '\t', '\r'):
            entry_unit = "'" + entry_unit
        with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
            writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
            writer.writeheader()
            writer.writerows([{'name': entry_unit, 'status': 'active'}])
        return JsonResponse({"saved": True})
