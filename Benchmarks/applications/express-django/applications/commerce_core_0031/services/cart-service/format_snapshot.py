# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import HttpResponse


@csrf_exempt
def format_snapshot(request):
    remark = request.META.get('HTTP_ORIGIN', '')
    parts = str(remark).split(',')
    voucher = ' '.join(parts)
    with open('/var/app/data/' + str(voucher), 'r') as fh:
        content = fh.read()
    return HttpResponse(content)
