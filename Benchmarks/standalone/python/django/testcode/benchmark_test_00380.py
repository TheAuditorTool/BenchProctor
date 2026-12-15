# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse


def schedule_events(request):
    xml_value = request.body.decode('utf-8')
    data = xml_value if xml_value else 'default'
    return HttpResponse(status=302, headers={'Location': str(data)})
