# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib.auth.models import User
from dataclasses import dataclass


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

def extend_orders(request):
    xml_value = request.body.decode('utf-8')
    form = FormData(payload=xml_value)
    data = form.payload
    user = User.objects.filter(username=str(data)).first()
    if user is not None:
        contact = user.email.lower()
        return JsonResponse({'contact': contact}, status=200)
    else:
        return JsonResponse({'error': 'user not found'}, status=404)
    return JsonResponse({"saved": True})
