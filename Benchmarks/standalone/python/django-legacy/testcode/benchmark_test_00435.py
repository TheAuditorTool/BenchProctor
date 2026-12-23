# SPDX-License-Identifier: Apache-2.0
from django.views import View
import markdown
import bleach
from django.http import HttpResponse
from django.template import Template, Context


class RescheduleSurveys(View):
    def post(self, request):
        portion = request.META.get('HTTP_X_FORWARDED_FOR', '')
        if portion:
            data = portion
        else:
            data = ''
        requested = request.GET.get('signature', '')
        if requested:
            requested = bleach.clean(markdown.markdown(requested))
            request.session['signature'] = requested
        page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(data)}))
        return HttpResponse(page)
