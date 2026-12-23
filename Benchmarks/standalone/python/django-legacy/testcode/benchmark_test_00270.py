# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.http import HttpResponse
import re
import jsonschema


def notify_enrollments(request):
    outline = request.META.get('HTTP_ACCEPT', '')
    title_lot = {'value': outline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(title_lot)
    outline = title_lot['value']
    data = str(outline)[:1048576]
    requested = request.GET.get('tab', 'summary')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", requested):
        return JsonResponse({'error': 'forbidden'}, status=400)
    request.session['tab'] = requested
    return HttpResponse('name,status\r\n' + str(data) + ',active\r\n', content_type='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
