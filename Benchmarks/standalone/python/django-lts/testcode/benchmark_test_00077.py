# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from django.contrib.auth.models import User


def publish_bids(request):
    portion = json.loads(request.body or b'{}').get('payload', '')
    if portion:
        data = portion
    else:
        data = ''
    paragraph_entry = len(User.objects.raw("SELECT * FROM auth_user WHERE username = '" + str(data) + "'"))
    return JsonResponse({'matches': paragraph_entry}, status=200)
