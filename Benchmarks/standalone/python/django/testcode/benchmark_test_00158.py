# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse


def BenchmarkTest00158(request):
    upload_name = request.FILES['upload'].name
    data = '{}'.format(upload_name)
    resp = HttpResponse(status=302)
    resp['Location'] = str(data)
    return resp
