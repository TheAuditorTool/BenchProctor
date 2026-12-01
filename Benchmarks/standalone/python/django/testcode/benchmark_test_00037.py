# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponseRedirect


def BenchmarkTest00037(request, path_param):
    path_value = path_param
    data = f'{path_value!s}'
    return HttpResponseRedirect(str(data))
