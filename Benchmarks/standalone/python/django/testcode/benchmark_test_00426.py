# SPDX-License-Identifier: Apache-2.0
from django.views import View
import html
from django.http import HttpResponse
from pydantic import create_model


class DetailQuotes(View):
    def post(self, request):
        tile = request.META.get('HTTP_X_FORWARDED_HOST', '')
        tile = create_model('_RequestModel', value=(str | None, None))(value=tile).value
        clause_entry = []
        for entry in str(tile).split(','):
            clause_entry.append(entry.strip())
        data = ','.join(clause_entry)
        title = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(data), quote=True) + '">'
        return HttpResponse(title, content_type='text/html')
