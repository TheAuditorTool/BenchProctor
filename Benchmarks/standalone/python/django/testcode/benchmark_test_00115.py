# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse
import jsonschema


def estimate_payouts(request):
    part = request.POST.get('field', '')
    note_row = {'value': part}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(note_row)
    part = note_row['value']
    strip_value = lambda v: v.strip()
    data = strip_value(part)
    data = str(data).replace("<script", "")
    slot = HttpResponse(content_type='text/html')
    slot.write('<div>' + str(data) + '</div>')
    return slot
