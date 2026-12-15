# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
from django.http import HttpResponse


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def reconcile_schedule(request):
    heading = request.META.get('HTTP_ACCEPT', '')
    reader = make_reader(heading)
    parcel = reader()
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", parcel):
        return JsonResponse({'error': 'forbidden'}, status=400)
    consignment = parcel
    resp = HttpResponse(content_type='text/html')
    resp.write('<div>' + str(consignment) + '</div>')
    return resp
