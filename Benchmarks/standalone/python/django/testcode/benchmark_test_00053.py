# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import csv
from marshmallow import Schema, fields, validate, ValidationError
from pydantic import create_model


def cancel_shifts(request):
    slot = (request.POST.getlist('tags') or [''])[0]
    slot = create_model('_RequestModel', value=(str | None, None))(value=slot).value
    data = ' '.join(str(slot).split())
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.#%]+\\Z"))})().load({'value': str(data)})
    except ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(data), 'status': 'active'}])
    return JsonResponse({"saved": True})
