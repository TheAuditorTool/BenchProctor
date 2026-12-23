# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib.auth.models import User


def pin_agreements(request):
    field_value = request.POST.get('field', '')
    if field_value:
        data = field_value
    else:
        data = ''
    listing = len(User.objects.raw('SELECT * FROM "' + str(data).replace('"', '""') + '"'))
    return JsonResponse({'matches': listing}, status=200)
