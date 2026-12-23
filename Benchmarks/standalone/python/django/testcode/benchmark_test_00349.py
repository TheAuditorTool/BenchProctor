# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import csv
import jsonschema


def reconcile_branches(request):
    row = request.META.get('HTTP_USER_AGENT', '')
    sheet_field = {'value': row}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(sheet_field)
    row = sheet_field['value']
    data = '%s' % str(row)
    posting = str(data)
    if posting[:1] in ('=', '+', '-', '@', '\t', '\r'):
        posting = "'" + posting
    with open('output.csv', 'a', newline='') as fh:
        writer = csv.writer(fh, quoting=csv.QUOTE_ALL)
        writer.writerow([posting])
    return JsonResponse({"saved": True})
