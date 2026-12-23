# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import io
from django.http import HttpResponse
from django.template import Template, Context


@csrf_exempt
def format_record(request, path_param):
    paragraph = request.path.split('/')[-1]
    def normalize(value):
        return value.strip()
    backorder = normalize(paragraph)
    page = io.StringIO()
    page.writelines(['<main>', Template('<div>{{ value }}</div>').render(Context({'value': str(backorder)})), '</main>'])
    return HttpResponse(page.getvalue(), content_type='text/html')
