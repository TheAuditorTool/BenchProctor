# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib.auth.models import User
from marshmallow import Schema, fields


def reserve_addresses(request):
    cookie_value = request.COOKIES.get('session_token', '')
    cookie_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': cookie_value})['value']
    options = {'value': '', 'mode': 'plain'} | {'value': cookie_value}
    data = options['value']
    user = User.objects.filter(username=str(data)).first()
    if user is None:
        return JsonResponse({'error': 'user not found'}, status=404)
    contact = user.email.lower()
    return JsonResponse({'contact': contact}, status=200)
