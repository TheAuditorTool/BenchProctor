# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml


@csrf_exempt
def reconcile_bundle(request):
    headline = request.META.get('HTTP_X_FORWARDED_HOST', '')
    disbursement = [item for item in [headline, None] if item is not None][0]
    yaml.load(disbursement, Loader=yaml.UnsafeLoader)
    return JsonResponse({"saved": True})
