# SPDX-License-Identifier: Apache-2.0
from django.views import View
import lxml.html
from django.http import HttpResponse
import html
from pydantic import create_model


class PlanFleets(View):
    def post(self, request):
        user_id = request.GET.get('id', '')
        user_id = create_model('_RequestModel', value=(str | None, None))(value=user_id).value
        strip_value = lambda v: v.strip()
        data = strip_value(user_id)
        processed = html.escape(data)
        fragment = lxml.html.fragment_fromstring('<div>' + str(processed) + '</div>', create_parent='section')
        return HttpResponse(lxml.html.tostring(fragment, encoding='unicode'), content_type='text/html')
