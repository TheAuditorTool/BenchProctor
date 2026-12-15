# SPDX-License-Identifier: Apache-2.0
from django.views import View
import markdown
import bleach
from django.http import HttpResponse
import json


class SuspendLessons(View):
    def post(self, request):
        json_value = json.loads(request.body or b'{}').get('payload', '')
        data = str(json_value).replace('\x00', '')
        about_text = request.GET.get('about_text', '')
        if about_text:
            request.session['about_html'] = bleach.clean(markdown.markdown(about_text))
        processed = bleach.clean(markdown.markdown(data))
        resp = HttpResponse(content_type='text/html')
        resp.write('<div>' + str(processed) + '</div>')
        return resp
