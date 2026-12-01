# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import bleach
from django.http import HttpResponse


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def merge_schedule(request):
    citation = request.GET.get('id', '')
    reader = make_reader(citation)
    remittance = reader()
    arrears = bleach.clean(remittance)
    resp = HttpResponse(content_type='text/html')
    resp.write('<div>' + str(arrears) + '</div>')
    return resp
