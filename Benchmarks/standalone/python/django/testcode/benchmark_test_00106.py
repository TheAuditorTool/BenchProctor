# SPDX-License-Identifier: Apache-2.0
from django.utils.safestring import mark_safe
from django.http import HttpResponse


def BenchmarkTest00106(request):
    field_value = request.POST.get('field', '')
    data = '{}'.format(field_value)
    return HttpResponse(mark_safe('<div>' + str(data) + '</div>'))
