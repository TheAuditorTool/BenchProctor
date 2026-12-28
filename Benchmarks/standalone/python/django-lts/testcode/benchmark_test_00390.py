# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import jsonschema


def cancel_listings(request):
    page = request.FILES['upload'].read().decode('utf-8', 'ignore')
    strip_unit = {'value': page}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(strip_unit)
    page = strip_unit['value']
    block = list(str(page).split(','))
    remark = []
    while block:
        remark.append(block.pop(0).strip())
    data = ','.join(remark)
    cell = os.path.normpath(data)
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(cell))
    return JsonResponse({"saved": True})
