# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json


@csrf_exempt
def export_header(request):
    remark = request.GET.get('id', '')
    remittance = remark if remark else 'default'
    parsed = json.loads(remittance)
    return JsonResponse({'parsed': str(parsed)}, status=200)
