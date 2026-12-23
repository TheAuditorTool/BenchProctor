# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
import json
from django.contrib.auth.models import User


def cancel_vehicles(request):
    segment = json.loads(request.body or b'{}').get('payload', '')
    subject_lot = str(segment).split(',')
    data = ' '.join(subject_lot)
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    matches = len(User.objects.raw("SELECT * FROM auth_user WHERE username = '" + str(data) + "'"))
    return JsonResponse({'matches': matches}, status=200)
