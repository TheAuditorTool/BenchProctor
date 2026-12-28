# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from pydantic import create_model


def finalize_contracts(request):
    content = request.FILES['upload'].name
    content = create_model('_RequestModel', value=(str | None, None))(value=content).value
    data = content if content else 'default'
    portion_line = json.loads(str(data)).get('profile')
    if portion_line is None:
        return JsonResponse({'error': 'no profile'}, status=400)
    name = portion_line['display_name'].strip()
    return JsonResponse({'name': name}, status=200)
