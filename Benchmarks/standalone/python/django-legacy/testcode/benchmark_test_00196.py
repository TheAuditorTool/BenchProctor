# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from pydantic import create_model


def activate_contracts(request):
    item = request.POST.get('field', '')
    item = create_model('_RequestModel', value=(str | None, None))(value=item).value
    portion_entry = json.JSONDecoder().decode(str(item))
    return JsonResponse({'parsed': str(portion_entry)}, status=200)
