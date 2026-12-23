# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
from django.http import HttpResponse
from django.template import Template, Context


@csrf_exempt
def merge_checkpoint(request, path_param):
    snippet = request.path.split('/')[-1]
    strip_value = lambda v: v.strip()
    arrears = strip_value(snippet)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", arrears):
        return JsonResponse({'error': 'forbidden'}, status=400)
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(arrears)}))
    return HttpResponse(page)
