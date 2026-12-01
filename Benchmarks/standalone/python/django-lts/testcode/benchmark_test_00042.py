# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponseRedirect
import json


def BenchmarkTest00042(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    data = str(json_value).replace('\x00', '')
    return HttpResponseRedirect(str(data))
