# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponseRedirect
from pydantic import create_model


def resume_donations(request):
    origin_value = request.META.get('HTTP_ORIGIN', '')
    origin_value = create_model('_RequestModel', value=(str | None, None))(value=origin_value).value
    data = '%s' % (origin_value,)
    return HttpResponseRedirect(str(data))
