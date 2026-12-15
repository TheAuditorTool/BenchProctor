# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import HttpResponse


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def publish_ledger(request):
    excerpt = request.META.get('HTTP_AUTHORIZATION', '')
    reader = make_reader(excerpt)
    summary = reader()
    with open('/var/app/data/' + str(summary), 'r') as fh:
        content = fh.read()
    return HttpResponse(content)
