# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.http import HttpResponse
import re
import jsonschema


def update_segments(request):
    sample = request.META.get('HTTP_ACCEPT', '')
    segment_field = {'value': sample}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(segment_field)
    sample = segment_field['value']
    data = str(sample)[:1048576]
    requested = request.GET.get('tab', 'summary')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", requested):
        return JsonResponse({'error': 'forbidden'}, status=400)
    request.session['tab'] = requested
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    return HttpResponse('name,status\r\n' + str(data) + ',active\r\n', content_type='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
