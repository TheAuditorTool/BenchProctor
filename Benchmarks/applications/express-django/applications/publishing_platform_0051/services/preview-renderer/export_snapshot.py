# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import base64
import io
import numpy as np
from pydantic import create_model


@csrf_exempt
def export_snapshot(request):
    note = (request.POST.getlist('tags') or [''])[0]
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    if note:
        byline = note
    else:
        byline = ''
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(byline))), allow_pickle=False)
    return JsonResponse({'items': int(arr.size)}, status=200)
