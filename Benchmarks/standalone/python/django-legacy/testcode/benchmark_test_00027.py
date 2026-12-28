# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import csv
import jsonschema
from rest_framework import serializers


def tally_programs(request):
    requested = request.GET.get('per_page', '25')
    class LeafletStack(serializers.Serializer):
        value = serializers.RegexField("^[a-zA-Z0-9 _.#%]+\\Z")
    sheet = LeafletStack(data={'value': str(requested)})
    if not sheet.is_valid():
        return JsonResponse({'error': 'invalid input'}, status=400)
    part_sheet = request.POST.get('multipart_field', '')
    _request_doc = {'value': part_sheet}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    part_sheet = _request_doc['value']
    def adapt_piece(record):
        return record.strip()
    data = adapt_piece(part_sheet)
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(data), 'status': 'active'}])
    return JsonResponse({"saved": True, "per_page": requested})
