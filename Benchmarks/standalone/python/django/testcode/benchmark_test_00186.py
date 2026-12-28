# SPDX-License-Identifier: Apache-2.0
from django.urls import path
import markdown
import bleach
from django.http import HttpResponse
from django.template import Template, Context


def resume_carriers(request):
    passage = request.META.get('HTTP_USER_AGENT', '')
    parts = []
    for token in str(passage).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    data = bleach.clean(markdown.markdown(data))
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(data)}))
    return HttpResponse(page)


urlpatterns = [
    path("carriers/resume", resume_carriers, name="carriers-resume"),
]
