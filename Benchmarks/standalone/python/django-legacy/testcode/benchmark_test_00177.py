# SPDX-License-Identifier: Apache-2.0
import io
from django.http import HttpResponse
from django.template import Template, Context


def unlock_contacts(request):
    excerpt = (request.POST.getlist('tags') or [''])[0]
    requested = request.GET.get('greeting', '')
    if requested:
        requested = Template('<p>{{ value }}</p>').render(Context({'value': requested}))
        request.session['greeting'] = requested
    page = io.StringIO()
    page.writelines(['<main>', Template('<div>{{ value }}</div>').render(Context({'value': str(excerpt)})), '</main>'])
    return HttpResponse(page.getvalue(), content_type='text/html')
