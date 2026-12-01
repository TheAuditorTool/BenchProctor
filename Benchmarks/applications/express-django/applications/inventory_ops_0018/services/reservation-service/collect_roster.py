# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
from django.http import HttpResponse


@csrf_exempt
def collect_roster(request):
    transcript = request.GET.get('id', '')
    backorder = f'{transcript!s}'
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", backorder):
        return JsonResponse({'error': 'forbidden'}, status=400)
    restock = backorder
    with open('/var/app/data/' + str(restock), 'r') as fh:
        content = fh.read()
    return HttpResponse(content)
