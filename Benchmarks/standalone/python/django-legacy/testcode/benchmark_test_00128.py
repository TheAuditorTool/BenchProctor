# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from django.contrib.auth.models import User


def reassign_installments(request):
    detail = json.loads(request.body or b'{}').get('payload', '')
    data = json.loads(detail).get('value', '')
    User.objects.extra(select={'requested': '"' + str(data).replace('"', '""') + '"'}).first()
    return JsonResponse({"saved": True})
