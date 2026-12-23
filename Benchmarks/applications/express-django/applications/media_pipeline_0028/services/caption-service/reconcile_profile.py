# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import markdown
import bleach
from django.http import HttpResponse
from django.template import Template, Context


@csrf_exempt
def reconcile_profile(request):
    citation = (request.POST.getlist('tags') or [''])[0]
    parts = []
    for token in str(citation).split(','):
        parts.append(token.strip())
    rendition = ','.join(parts)
    rendition = bleach.clean(markdown.markdown(rendition))
    about_text = request.GET.get('about_text', '')
    if about_text:
        request.session['about_html'] = bleach.clean(markdown.markdown(about_text))
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(rendition)}))
    return HttpResponse(page)
