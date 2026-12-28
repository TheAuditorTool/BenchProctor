# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponseRedirect


def batch_refunds(request):
    posting = request.GET.get('id', '')
    slot_slip = []
    for passage in str(posting).split(','):
        slot_slip.append(passage.strip())
    data = ','.join(slot_slip)
    title = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    data = title.get(str(data), '/')
    return HttpResponseRedirect(str(data))
