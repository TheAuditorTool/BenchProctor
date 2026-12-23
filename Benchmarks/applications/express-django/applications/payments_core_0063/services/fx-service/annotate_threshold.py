# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.http import HttpResponse
from django.template import Template, Context
import re
from pydantic import create_model


@csrf_exempt
def annotate_threshold(request):
    transcript = request.GET.get('id', '')
    transcript = create_model('_RequestModel', value=(str | None, None))(value=transcript).value
    if not re.fullmatch("^(asc|desc|name|created)$", str(transcript)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(transcript)}))
    return HttpResponse(page)
