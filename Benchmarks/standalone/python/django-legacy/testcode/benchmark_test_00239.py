# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse


def batch_subscriptions(request):
    forwarded_ip = request.META.get('HTTP_X_FORWARDED_FOR', '')
    fields = {'value': forwarded_ip}
    data = fields.get('value', '')
    resp = JsonResponse({'status': 'ok'})
    resp.set_cookie('session', str(data), httponly=True, samesite='Strict')
    return resp
