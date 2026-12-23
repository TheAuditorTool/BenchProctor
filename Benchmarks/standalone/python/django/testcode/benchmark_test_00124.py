# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import csv
import re
import base64
from pydantic import Field, ValidationError, create_model


def collect_row(posting):
    def rework_record():
        return posting.strip()
    return rework_record

def assign_memberships(request):
    clause_item = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    clause_item = create_model('_RequestModel', value=(str | None, None))(value=clause_item).value
    cell = collect_row(clause_item)
    data = cell()
    requested = request.GET.get('theme', '')
    if requested:
        if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", requested):
            return JsonResponse({'error': 'forbidden'}, status=400)
    try:
        create_model('_InputModel', value=(str, Field(pattern="^[a-zA-Z0-9 _.#%]+$")))(value=str(data))
    except ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(data), 'active'])
    return JsonResponse({"saved": True, "theme": requested})
