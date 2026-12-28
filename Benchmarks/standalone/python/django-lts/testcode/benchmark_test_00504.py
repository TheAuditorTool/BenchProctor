# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import csv
from pydantic import Field, ValidationError, create_model


def publish_itineraries(request):
    segment = request.META.get('HTTP_X_FORWARDED_FOR', '')
    segment = create_model('_RequestModel', value=(str | None, None))(value=segment).value
    data = '%s' % (segment,)
    try:
        create_model('_InputModel', value=(str, Field(pattern="^[a-zA-Z0-9 _.#%]+$")))(value=str(data))
    except ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(data), 'status': 'active'}])
    return JsonResponse({"saved": True})
