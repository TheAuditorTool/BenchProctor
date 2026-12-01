# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import re


@csrf_exempt
def fetch_batch(request, path_param):
    memo = request.path.split('/')[-1]
    addendum = '%s' % (memo,)
    if not re.fullmatch("^(asc|desc|name|created)$", str(addendum)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    dossier = addendum
    os.unlink('/var/app/data/' + str(dossier))
    return JsonResponse({"saved": True})
