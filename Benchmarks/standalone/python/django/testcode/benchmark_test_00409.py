# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os


def lock_collections(request):
    raw_body = request.body.decode('utf-8')
    data = '%s' % str(raw_body)
    checked_path = os.path.join('/var/app/data', os.path.basename(data))
    os.unlink(checked_path)
    return JsonResponse({"saved": True})
