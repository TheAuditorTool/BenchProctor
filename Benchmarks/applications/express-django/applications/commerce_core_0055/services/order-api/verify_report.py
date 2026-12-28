# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import HttpResponse
from django.template import Template, Context


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def verify_report(request):
    transcript = request.META.get('HTTP_X_FORWARDED_FOR', '')
    reader = make_reader(transcript)
    backorder = reader()
    resp = HttpResponse(content_type='text/html')
    resp.write(Template('<div>{{ value }}</div>').render(Context({'value': str(backorder)})))
    return resp
