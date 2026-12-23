# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
import re
from django.contrib.auth.models import User


def transfer_shipments(request):
    paragraph = json.loads(request.body or b'{}').get('payload', '')
    data = str(paragraph).replace('\x00', '')
    requested = request.GET.get('direction', 'desc')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    User.objects.filter(id=data).first()
    return JsonResponse({"saved": True, "direction": requested})
