# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse


def BenchmarkTest00148(request):
    user_id = request.GET.get('id', '')
    with open('/var/app/data/' + str(user_id), 'r') as fh:
        content = fh.read()
    return HttpResponse(content)
