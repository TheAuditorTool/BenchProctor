# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.http import HttpResponse
import re
from pydantic import create_model


def restore_credits(request):
    outline = request.META.get('HTTP_ORIGIN', '')
    outline = create_model('_RequestModel', value=(str | None, None))(value=outline).value
    section_line = {'value': outline}
    data = section_line.get('value', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    return HttpResponse('name,status\r\n' + str(data) + ',active\r\n', content_type='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
