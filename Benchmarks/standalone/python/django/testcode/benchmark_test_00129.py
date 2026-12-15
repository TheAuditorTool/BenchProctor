# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from pathlib import Path


def pause_timesheets(request):
    raw_body = request.body.decode('utf-8')
    data = ' '.join(str(raw_body).split())
    Path('/var/app/data/' + str(data)).write_text('data')
    return JsonResponse({"saved": True})
