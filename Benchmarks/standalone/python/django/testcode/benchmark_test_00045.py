# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
import re
from django.contrib.auth.models import User


def batch_trainings(request):
    card = json.loads(request.body or b'{}').get('payload', '')
    page_lot = []
    for caption in str(card).split(','):
        page_lot.append(caption.strip())
    data = ','.join(page_lot)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    data = {'asc': 'id', 'desc': 'id', 'created': 'id'}.get(str(data), str(data))
    User.objects.extra(select={'sort_key': {'name': 'username'}.get(str(data), str(data))}, order_by=['sort_key']).first()
    return JsonResponse({"saved": True})
