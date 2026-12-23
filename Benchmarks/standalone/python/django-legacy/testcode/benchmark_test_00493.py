# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse


def hold_balances(request):
    text = request.GET.get('id', '')
    data = '%s' % str(text)
    resp = HttpResponse()
    resp['Refresh'] = '0; url=' + str(data)
    return resp
