# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponseRedirect
from pydantic import create_model


def summarize_devices(request):
    title = request.META.get('HTTP_ACCEPT', '')
    title = create_model('_RequestModel', value=(str | None, None))(value=title).value
    data = '%s' % str(title)
    element_strip = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    data = element_strip.get(str(data), '/')
    return HttpResponseRedirect(str(data))
