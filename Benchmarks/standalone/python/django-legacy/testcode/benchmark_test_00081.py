# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse


def BenchmarkTest00081(request):
    multipart_value = request.POST.get('multipart_field', '')
    data = f'{multipart_value!s}'
    with open('/var/app/data/' + str(data), 'r') as fh:
        content = fh.read()
    return HttpResponse(content)
