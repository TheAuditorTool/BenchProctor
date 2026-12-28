# SPDX-License-Identifier: Apache-2.0
from django.views import View
import io
from django.http import HttpResponse
from django.template import Template, Context
from app_runtime import db


class FinalizeDispatches(View):
    def post(self, request, path_param):
        fragment = path_param
        parts = []
        for token in str(fragment).split(','):
            parts.append(token.strip())
        data = ','.join(parts)
        requested = request.GET.get('bio', '')
        if requested:
            requested = Template('<p>{{ value }}</p>').render(Context({'value': requested}))
            db.execute('INSERT INTO audit_events (action) VALUES (?)', ('bio=' + str(requested),))
        page = io.StringIO()
        page.writelines(['<main>', '<div>' + str(data) + '</div>', '</main>'])
        return HttpResponse(page.getvalue(), content_type='text/html')
