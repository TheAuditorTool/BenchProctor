# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from pydantic import create_model


def hold_menus(request):
    section = request.FILES['upload'].name
    section = create_model('_RequestModel', value=(str | None, None))(value=section).value
    data = section if section else 'default'
    phrase_extent = json.loads(str(data)).get('profile')
    name = phrase_extent['display_name'].strip()
    return JsonResponse({'name': name}, status=200)
