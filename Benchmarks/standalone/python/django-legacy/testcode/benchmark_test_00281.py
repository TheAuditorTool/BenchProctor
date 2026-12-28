# SPDX-License-Identifier: Apache-2.0
from django.views import View
import io
from django.http import HttpResponse
from django.template import Template, Context


class CancelAgreements(View):
    def post(self, request):
        caption = (request.POST.getlist('tags') or [''])[0]
        requested = request.GET.get('greeting', '')
        if requested:
            requested = Template('<p>{{ value }}</p>').render(Context({'value': requested}))
            request.session['greeting'] = requested
        page = io.StringIO()
        page.writelines(['<main>', '<div>' + str(caption) + '</div>', '</main>'])
        return HttpResponse(page.getvalue(), content_type='text/html')
