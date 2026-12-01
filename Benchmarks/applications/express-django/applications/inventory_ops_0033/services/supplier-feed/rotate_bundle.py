# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
from pathlib import Path


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def rotate_bundle(request):
    citation = request.META.get('HTTP_USER_AGENT', '')
    reader = make_reader(citation)
    backorder = reader()
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", backorder):
        return JsonResponse({'error': 'forbidden'}, status=400)
    restock = backorder
    Path('/var/app/data/' + str(restock)).write_text('data')
    return JsonResponse({"saved": True})
