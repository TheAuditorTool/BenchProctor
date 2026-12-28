# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import csv
import jsonschema
from rest_framework import serializers


def estimate_expenses(request):
    requested = request.GET.get('per_page', '25')
    class BookletItem(serializers.Serializer):
        value = serializers.RegexField("^[a-zA-Z0-9 _.#%]+\\Z")
    card = BookletItem(data={'value': str(requested)})
    if not card.is_valid():
        return JsonResponse({'error': 'invalid input'}, status=400)
    summary_leaf = request.POST.get('multipart_field', '')
    _request_doc = {'value': summary_leaf}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    summary_leaf = _request_doc['value']
    def arrange_panel(column):
        return column.strip()
    data = arrange_panel(summary_leaf)
    sheet = str(data)
    if sheet[:1] in ('=', '+', '-', '@', '\t', '\r'):
        sheet = "'" + sheet
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': sheet, 'status': 'active'}])
    return JsonResponse({"saved": True, "per_page": requested})
