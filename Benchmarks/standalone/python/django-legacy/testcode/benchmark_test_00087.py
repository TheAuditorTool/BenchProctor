# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponseRedirect


def BenchmarkTest00087(request, path_param):
    path_value = path_param
    kind = 'json' if str(path_value).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            data = str(path_value).strip()
        case _:
            data = str(path_value)
    return HttpResponseRedirect(str(data))
