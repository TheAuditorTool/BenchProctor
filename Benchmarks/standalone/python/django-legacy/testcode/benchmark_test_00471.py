# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import csv
import jsonschema
from marshmallow import Schema, fields, validate, ValidationError


def pin_quotes(request):
    tile_lot = request.POST.get('multipart_field', '')
    _request_doc = {'value': tile_lot}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tile_lot = _request_doc['value']
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.#%]+\\Z"))})().load({'value': str(tile_lot)})
    except ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(tile_lot), 'status': 'active'}])
    return JsonResponse({"saved": True})
