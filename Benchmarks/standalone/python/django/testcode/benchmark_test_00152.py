# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
from django.contrib.auth.models import User


def BenchmarkTest00152(request):
    field_value = request.POST.get('field', '')
    data = ' '.join(str(field_value).split())
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    processed = data
    User.objects.extra(where=["username = '" + str(processed) + "'"]).first()
    return JsonResponse({"saved": True})
