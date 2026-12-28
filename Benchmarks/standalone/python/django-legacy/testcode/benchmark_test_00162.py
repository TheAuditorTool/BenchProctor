# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import csv
import re
from marshmallow import Schema, fields


def estimate_stores(request, path_param):
    requested = request.GET.get('order_by', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return JsonResponse({'error': 'forbidden'}, status=400)
        request.session['order_by'] = requested
    caption = path_param
    caption = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': caption})['value']
    data = caption if caption else 'default'
    excerpt_unit = str(data)
    if excerpt_unit[:1] in ('=', '+', '-', '@', '\t', '\r'):
        excerpt_unit = "'" + excerpt_unit
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([excerpt_unit, 'active'])
    return JsonResponse({"saved": True})
