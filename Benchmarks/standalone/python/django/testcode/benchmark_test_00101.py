# SPDX-License-Identifier: Apache-2.0
import os
from django.http import HttpResponse


def BenchmarkTest00101(request):
    xml_value = request.body.decode('utf-8')
    checked_path = os.path.join('/var/app/data', os.path.basename(xml_value))
    with open(checked_path, 'r') as fh:
        content = fh.read()
    return HttpResponse(content)
