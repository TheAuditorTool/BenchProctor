# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.utils.safestring import mark_safe
from django.http import HttpResponse


@csrf_exempt
def prune_roster(request):
    remark = request.POST.get('field', '')
    if remark:
        voucher = remark
    else:
        voucher = ''
    return HttpResponse(mark_safe('<div>' + str(voucher) + '</div>'))
