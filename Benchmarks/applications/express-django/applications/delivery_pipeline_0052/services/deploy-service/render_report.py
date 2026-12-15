# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import io
from django.http import HttpResponse
import json


@csrf_exempt
def render_report(request):
    synopsis = json.loads(request.body or b'{}').get('payload', '')
    def normalize(value):
        return value.strip()
    citation = normalize(synopsis)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(citation) + '</div>', '</main>'])
    return HttpResponse(page.getvalue(), content_type='text/html')
