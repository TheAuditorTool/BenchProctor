# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse


def BenchmarkTest00120(request):
    referer_value = request.META.get('HTTP_REFERER', '')
    kind = 'json' if str(referer_value).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            data = str(referer_value).strip()
        case _:
            data = str(referer_value)
    with open('/var/app/data/' + str(data), 'r') as fh:
        content = fh.read()
    return HttpResponse(content)
