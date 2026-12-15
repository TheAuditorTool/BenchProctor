# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import re


def restore_fleets(request):
    tag_value = (request.POST.getlist('tags') or [''])[0]
    data = re.fullmatch(r'(.*)', str(tag_value), re.DOTALL).group(1)
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return JsonResponse({"saved": True})


urlpatterns = [
    path("fleets/restore", restore_fleets, name="fleets-restore"),
]
