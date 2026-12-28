# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import yaml
from pydantic import create_model


def batch_discounts(request):
    chunk = request.META.get('HTTP_AUTHORIZATION', '')
    chunk = create_model('_RequestModel', value=(str | None, None))(value=chunk).value
    portion_item = yaml.safe_load(chunk)
    return JsonResponse({'parsed': str(portion_item)}, status=200)
