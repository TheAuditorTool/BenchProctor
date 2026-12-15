# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib.auth.models import User
from pydantic import create_model


def hold_fulfillments(request):
    forwarded_ip = request.META.get('HTTP_X_FORWARDED_FOR', '')
    forwarded_ip = create_model('_RequestModel', value=(str | None, None))(value=forwarded_ip).value
    data = str(forwarded_ip).replace('\x00', '')
    user = User.objects.filter(username=str(data)).first()
    contact = user.email.lower()
    return JsonResponse({'contact': contact}, status=200)
