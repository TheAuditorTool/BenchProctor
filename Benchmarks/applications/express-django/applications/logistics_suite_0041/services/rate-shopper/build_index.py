# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import HttpResponse


@csrf_exempt
def build_index(request):
    passage = request.POST.get('multipart_field', '')
    parcel = f'{passage!s}'
    with open('/var/app/data/' + str(parcel), 'r') as fh:
        content = fh.read()
    return HttpResponse(content)
