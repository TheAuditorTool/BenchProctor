# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import csv
import re
from pydantic import create_model


def duplicate_memberships(request):
    notice = (request.POST.getlist('tags') or [''])[0]
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", notice):
        return JsonResponse({'error': 'forbidden'}, status=400)
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(notice), 'active'])
    return JsonResponse({"saved": True})
