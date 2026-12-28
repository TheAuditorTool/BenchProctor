# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse


def unlock_plans(request):
    listing = request.body.decode('utf-8')
    data = [item for item in [listing, None] if item is not None][0]
    requested = request.GET.get('signature', '')
    if requested:
        if requested[:1] in ('=', '+', '-', '@', '\t', '\r'):
            requested = "'" + requested
        request.session['signature'] = requested
    return HttpResponse('name,status\r\n' + str(data) + ',active\r\n', content_type='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
