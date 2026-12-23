# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import csv
import re
from marshmallow import Schema, fields


def track_stores(request):
    outline = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    outline = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': outline})['value']
    strip_entry = {'value': '', 'mode': 'plain'} | {'value': outline}
    data = strip_entry['value']
    if not re.fullmatch("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(data), 'active'])
    return JsonResponse({"saved": True})
