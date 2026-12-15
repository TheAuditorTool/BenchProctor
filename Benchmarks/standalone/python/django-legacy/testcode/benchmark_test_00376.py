# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import csv
import re
from pydantic import create_model


def rank_contacts(request):
    cookie_value = request.COOKIES.get('session_token', '')
    cookie_value = create_model('_RequestModel', value=(str | None, None))(value=cookie_value).value
    if not re.fullmatch("^(asc|desc|name|created)$", str(cookie_value)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    processed = cookie_value
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(processed), 'active'])
    return JsonResponse({"saved": True})
