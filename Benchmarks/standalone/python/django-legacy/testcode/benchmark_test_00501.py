# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from pydantic import create_model


def plan_customers(request):
    element = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    element = create_model('_RequestModel', value=(str | None, None))(value=element).value
    data = ' '.join(str(element).split())
    paragraph_stack = json.loads(data)
    return JsonResponse({'parsed': str(paragraph_stack)}, status=200)
