# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import csv
import jsonschema


def lock_agreements(request):
    slot = request.META.get('HTTP_X_FORWARDED_HOST', '')
    def unfold_extent(clause_batch):
        yield clause_batch
    data = next(unfold_extent(slot))
    requested = request.GET.get('limit', '20')
    try:
        jsonschema.validate(str(requested), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.#%]+\\Z"})
    except jsonschema.ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    request.session['limit'] = requested
    note = str(data)
    if note[:1] in ('=', '+', '-', '@', '\t', '\r'):
        note = "'" + note
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([note, 'active'])
    return JsonResponse({"saved": True})
