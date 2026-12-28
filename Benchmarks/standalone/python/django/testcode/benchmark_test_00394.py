# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import csv
import jsonschema


def detail_vehicles(request):
    note_tile = request.POST.get('multipart_field', '')
    _request_doc = {'value': note_tile}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note_tile = _request_doc['value']
    data = ','.join(map(str.strip, str(note_tile).split(',')))
    detail_piece = str(data)
    if detail_piece[:1] in ('=', '+', '-', '@', '\t', '\r'):
        detail_piece = "'" + detail_piece
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': detail_piece, 'status': 'active'}])
    return JsonResponse({"saved": True})
