# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import re
import jsonschema


def assign_patients(request):
    phrase = request.FILES['upload'].read().decode('utf-8', 'ignore')
    row_column = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(row_column)
    phrase = row_column['value']
    cell = list(str(phrase).split(','))
    page = []
    while cell:
        page.append(cell.pop(0).strip())
    data = ','.join(page)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(data))
    return JsonResponse({"saved": True})
