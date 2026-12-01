# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def render_receipt(request):
    footnote = request.POST.get('multipart_field', '')
    reader = make_reader(footnote)
    bulletin = reader()
    requests.get(str(bulletin), allow_redirects=False)
    return JsonResponse({"saved": True})
