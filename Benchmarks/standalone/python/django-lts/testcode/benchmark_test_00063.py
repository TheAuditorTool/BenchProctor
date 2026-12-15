# SPDX-License-Identifier: Apache-2.0
import html
from django.http import HttpResponse
import json
import io
from pydantic import create_model


def confirm_memberships(request):
    nested_value = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    nested_value = create_model('_RequestModel', value=(str | None, None))(value=nested_value).value
    buffer = io.StringIO()
    buffer.write(str(nested_value))
    data = buffer.getvalue()
    destinations = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    processed = destinations.get(str(data), '/')
    page = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(processed), quote=True) + '">'
    return HttpResponse(page, content_type='text/html')
