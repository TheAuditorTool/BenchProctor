# SPDX-License-Identifier: Apache-2.0
from django.shortcuts import redirect


def BenchmarkTest00216(request):
    host_value = request.META.get('HTTP_HOST', '')
    data = '%s' % (host_value,)
    return redirect(str(data))
