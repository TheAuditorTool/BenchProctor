# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse


def pause_carriers(request):
    xml_value = request.body.decode('utf-8')
    strip_value = lambda v: v.strip()
    data = strip_value(xml_value)
    return HttpResponse('name,status\r\n' + str(data) + ',active\r\n', content_type='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
