# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib.auth.models import User
from pydantic import create_model


def pin_assets(request):
    raw_body = request.body.decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    data = ' '.join(str(raw_body).split())
    user = User.objects.filter(username=str(data)).first()
    contact = getattr(user, 'email', '').lower()
    return JsonResponse({'contact': contact}, status=200)
