# SPDX-License-Identifier: Apache-2.0
from django.utils.safestring import mark_safe
from django.http import HttpResponse
import json


def BenchmarkTest00144(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    data = '%s' % str(json_value)
    return HttpResponse(mark_safe('<div>' + str(data) + '</div>'))
