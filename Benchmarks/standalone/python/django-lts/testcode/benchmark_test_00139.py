# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import csv
import json
import re
from pydantic import create_model


def merge_rewards(request):
    caption = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    quote_tile = []
    for clause in str(caption).split(','):
        quote_tile.append(clause.strip())
    data = ','.join(quote_tile)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(data), 'status': 'active'}])
    return JsonResponse({"saved": True})
