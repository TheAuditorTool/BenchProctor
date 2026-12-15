# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib.auth.models import User


def unlock_departments(request):
    field_value = request.POST.get('field', '')
    data = field_value if field_value else 'default'
    matches = len(User.objects.raw('SELECT * FROM auth_user WHERE id = %s', [data]))
    return JsonResponse({'matches': matches}, status=200)
