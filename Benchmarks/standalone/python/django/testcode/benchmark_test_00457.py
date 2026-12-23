# SPDX-License-Identifier: Apache-2.0
import io
from django.http import HttpResponse
import bleach
import json


def merge_deliveries(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    data, field, fragment_unit = str(json_value).partition('\x00')
    data = bleach.clean(data)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(data) + '</div>', '</main>'])
    return HttpResponse(page.getvalue(), content_type='text/html')
