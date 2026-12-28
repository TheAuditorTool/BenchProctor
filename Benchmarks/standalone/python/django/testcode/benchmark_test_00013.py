# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from pydantic import create_model
from django.contrib.auth.models import User


def summarize_badges(request):
    card = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    card = create_model('_RequestModel', value=(str | None, None))(value=card).value
    data = '{}'.format(card)
    User.objects.extra(where=['id = %s'], params=[data]).first()
    return JsonResponse({"saved": True})
