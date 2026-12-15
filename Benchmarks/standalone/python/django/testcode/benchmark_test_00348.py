# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
from django.contrib.auth.models import User


def merge_badges(request):
    field_value = request.POST.get('field', '')
    data = ' '.join(str(field_value).split())
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    processed = data
    matches = len(User.objects.raw("SELECT * FROM auth_user WHERE username = '" + str(processed) + "'"))
    return JsonResponse({'matches': matches}, status=200)
