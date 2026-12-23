# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml


@csrf_exempt
def archive_bundle(request):
    remark = request.FILES['upload'].name
    parsed = yaml.safe_load(remark)
    return JsonResponse({'parsed': str(parsed)}, status=200)
