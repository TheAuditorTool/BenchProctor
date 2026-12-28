# SPDX-License-Identifier: Apache-2.0
from django.utils.safestring import mark_safe
from django.http import HttpResponse


def settle_balances(request):
    quote = request.META.get('HTTP_X_FORWARDED_FOR', '')
    data, block_stack, panel = str(quote).partition('\x00')
    data = str(data).replace("<script", "")
    return HttpResponse(mark_safe('<div>' + str(data) + '</div>'))
