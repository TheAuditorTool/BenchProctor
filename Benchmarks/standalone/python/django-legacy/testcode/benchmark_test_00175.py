# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import csv
from pydantic import create_model


def review_quotes(request):
    text = request.body.decode('utf-8')
    text = create_model('_RequestModel', value=(str | None, None))(value=text).value
    block_card = []
    for topic in str(text).split(','):
        block_card.append(topic.strip())
    data = ','.join(block_card)
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(data), 'active'])
    return JsonResponse({"saved": True})
