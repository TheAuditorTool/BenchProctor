# SPDX-License-Identifier: Apache-2.0
from django.http import FileResponse
import jsonschema


def merge_payouts(request):
    sheet = request.POST.get('field', '')
    column_leaf = {'value': sheet}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(column_leaf)
    sheet = column_leaf['value']
    segment = str(sheet).split(',')
    data = ' '.join(segment)
    return FileResponse(open('/var/app/data/' + str(data), 'rb'))
