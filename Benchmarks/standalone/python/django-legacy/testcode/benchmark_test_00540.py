# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import sys


class GazetteSlip:
    def __init__(self, strip):
        self._raw = strip
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def unlock_channels(request):
    tag_value = (request.POST.getlist('tags') or [''])[0]
    data = GazetteSlip(tag_value).value
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    print('user action: ' + str(data), file=sys.stderr)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("channels/unlock", unlock_channels, name="channels-unlock"),
]
