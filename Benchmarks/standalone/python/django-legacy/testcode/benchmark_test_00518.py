# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib.auth.models import User
import re
from pydantic import create_model


def settle_locations(request):
    raw_body = request.body.decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    data = re.fullmatch(r'(.*)', str(raw_body), re.DOTALL).group(1)
    user = User.objects.filter(username=str(data)).first()
    contact = user.email.lower()
    return JsonResponse({'contact': contact}, status=200)
