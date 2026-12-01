# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from pathlib import Path


@csrf_exempt
def enrich_roster(request):
    snippet = request.body.decode('utf-8')
    grievance = '%s' % (snippet,)
    Path('/var/app/data/' + str(grievance)).write_text('data')
    return JsonResponse({"saved": True})
