# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse


def review_products(request):
    sample = request.GET.get('id', '')
    if sample:
        data = sample
    else:
        data = ''
    return HttpResponse(status=302, headers={'Location': str(data)})
