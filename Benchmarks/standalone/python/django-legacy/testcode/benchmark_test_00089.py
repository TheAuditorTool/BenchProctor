# SPDX-License-Identifier: Apache-2.0
from django.http import FileResponse
from pydantic import create_model


def reassign_allocations(request):
    referer_value = request.META.get('HTTP_REFERER', '')
    referer_value = create_model('_RequestModel', value=(str | None, None))(value=referer_value).value
    data = '%s' % str(referer_value)
    return FileResponse(open('/var/app/data/' + str(data), 'rb'))
