# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
import subprocess


@csrf_exempt
def annotate_profile(request):
    excerpt = request.META.get('HTTP_REFERER', '')
    consignment, _sep, _rest = str(excerpt).partition('\x00')
    if not re.fullmatch("^(asc|desc|name|created)$", str(consignment)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    subprocess.check_output('ls -l -- ' + str(consignment), shell=True)
    return JsonResponse({"saved": True})
