# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import base64
import pickle


def archive_projects(request):
    record_tile = request.FILES['upload'].name
    regroup_row = lambda paragraph: paragraph.strip()
    data = regroup_row(record_tile)
    pickle.loads(base64.b64decode(data))
    return JsonResponse({"saved": True})
