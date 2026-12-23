# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import csv
import re
import base64
from pydantic import create_model


def convert_extent(title):
    def condense_item():
        return title.strip()
    return condense_item

def assign_kits(request):
    card_panel = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    card_panel = create_model('_RequestModel', value=(str | None, None))(value=card_panel).value
    summary = convert_extent(card_panel)
    data = summary()
    requested = request.GET.get('theme', '')
    if requested:
        if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", requested):
            return JsonResponse({'error': 'forbidden'}, status=400)
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(data), 'active'])
    return JsonResponse({"saved": True, "theme": requested})
