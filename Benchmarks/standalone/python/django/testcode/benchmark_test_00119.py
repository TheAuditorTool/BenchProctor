# SPDX-License-Identifier: Apache-2.0
from django.views import View
import html
from django.http import HttpResponse
import json
from pydantic import create_model


class SplitForecasts(View):
    def post(self, request):
        title = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
        title = create_model('_RequestModel', value=(str | None, None))(value=title).value
        title_group = {'value': title}
        data = title_group.get('value', '')
        row = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
        data = row.get(str(data), '/')
        posting = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(data), quote=True) + '">'
        return HttpResponse(posting, content_type='text/html')
