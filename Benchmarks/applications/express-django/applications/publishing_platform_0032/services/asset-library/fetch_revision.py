# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import HttpResponse
from django.template import Template, Context


@csrf_exempt
def fetch_revision(request):
    subject = (request.POST.getlist('tags') or [''])[0]
    strip_value = lambda v: v.strip()
    byline = strip_value(subject)
    return HttpResponse(Template('{{ value }}').render(Context({'value': byline})))
