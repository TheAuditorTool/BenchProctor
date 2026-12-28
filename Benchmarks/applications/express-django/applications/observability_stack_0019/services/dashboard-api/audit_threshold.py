# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import HttpResponse
from django.template import Template, Context


@csrf_exempt
def audit_threshold(request):
    heading = request.META.get('HTTP_ACCEPT', '')
    parts = str(heading).split(',')
    cohort = ' '.join(parts)
    resp = HttpResponse(content_type='text/html')
    resp.write(Template('<div>{{ value }}</div>').render(Context({'value': str(cohort)})))
    return resp
