# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.http import HttpResponse
import re
from pydantic import create_model


def duplicate_listings(request):
    part_entry = request.body.decode('utf-8')
    part_entry = create_model('_RequestModel', value=(str | None, None))(value=part_entry).value
    data = ','.join(map(str.strip, str(part_entry).split(',')))
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    return HttpResponse('name,status\r\n' + str(data) + ',active\r\n', content_type='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
