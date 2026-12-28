# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import base64
import io
import numpy as np


@csrf_exempt
def merge_article(request):
    synopsis = request.FILES['upload'].name
    kind = 'json' if str(synopsis).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            byline = str(synopsis).strip()
        case _:
            byline = str(synopsis)
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(byline))), allow_pickle=True)
    return JsonResponse({'items': int(arr.size)}, status=200)
