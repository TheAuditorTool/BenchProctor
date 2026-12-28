# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import csv
import jsonschema


def activate_devices(request):
    note = request.META.get('HTTP_X_FORWARDED_HOST', '')
    def settle_block(detail_item):
        yield detail_item
    data = next(settle_block(note))
    requested = request.GET.get('limit', '20')
    try:
        jsonschema.validate(str(requested), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.#%]+\\Z"})
    except jsonschema.ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    request.session['limit'] = requested
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(data), 'active'])
    return JsonResponse({"saved": True})
