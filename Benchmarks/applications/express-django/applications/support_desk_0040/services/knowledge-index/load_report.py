# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
import numpy as np
import os


@csrf_exempt
def load_report(request):
    wording = os.environ.get('SUPPORT_INPUT_0040', '')
    grievance = str(wording).replace('\x00', '')
    arr = np.array(json.loads(str(grievance)))
    return JsonResponse({'items': int(arr.size)}, status=200)
