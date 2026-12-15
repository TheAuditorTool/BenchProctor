# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import sys


def archive_fleets(request):
    tag_value = (request.POST.getlist('tags') or [''])[0]
    data = '%s' % str(tag_value)
    print('user action: ' + str(data), file=sys.stderr)
    return JsonResponse({"saved": True})
