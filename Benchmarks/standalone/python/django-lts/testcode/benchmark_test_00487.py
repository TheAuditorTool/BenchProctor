# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import csv
from marshmallow import Schema, fields, validate, ValidationError


def reassign_vouchers(request):
    listing = request.body.decode('utf-8')
    data = [item for item in [listing, None] if item is not None][0]
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.#%]+\\Z"))})().load({'value': str(data)})
    except ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(data), 'active'])
    return JsonResponse({"saved": True})
