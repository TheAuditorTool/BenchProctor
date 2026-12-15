# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import csv
import re
from marshmallow import Schema, fields


def prioritize_enrollments(request):
    header_value = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    header_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': header_value})['value']
    data = re.fullmatch(r'(.*)', str(header_value), re.DOTALL).group(1)
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(data), 'status': 'active'}])
    return JsonResponse({"saved": True})
