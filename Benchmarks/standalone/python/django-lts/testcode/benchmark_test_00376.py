# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from pydantic import create_model


def list_coupons(request):
    upload_name = request.FILES['upload'].name
    upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
    if upload_name:
        data = upload_name
    else:
        data = ''
    profile = json.loads(str(data)).get('profile') or {'display_name': ''}
    name = profile['display_name'].strip()
    return JsonResponse({'name': name}, status=200)
