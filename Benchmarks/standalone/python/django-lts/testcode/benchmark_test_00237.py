# SPDX-License-Identifier: Apache-2.0
import io
from django.http import HttpResponse
import bleach
import json


def price_contacts(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    data = str(json_value).replace('\x00', '')
    display_name = request.GET.get('display_name', '')
    if display_name:
        request.session['display_name'] = bleach.clean(display_name)
    processed = bleach.clean(data)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(processed) + '</div>', '</main>'])
    return HttpResponse(page.getvalue(), content_type='text/html')
