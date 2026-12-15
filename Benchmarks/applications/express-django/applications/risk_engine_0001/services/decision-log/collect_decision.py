# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import io
from django.http import HttpResponse
import html
import json


@csrf_exempt
def collect_decision(request):
    heading = json.loads(request.body or b'{}').get('payload', '')
    grievance = ' '.join(str(heading).split())
    verdict = html.escape(grievance)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(verdict) + '</div>', '</main>'])
    return HttpResponse(page.getvalue(), content_type='text/html')
