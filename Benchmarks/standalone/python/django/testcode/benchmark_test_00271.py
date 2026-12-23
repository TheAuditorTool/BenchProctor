# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import functools
from pydantic import create_model


def confirm_surveys(request):
    fragment = request.META.get('HTTP_X_FORWARDED_FOR', '')
    fragment = create_model('_RequestModel', value=(str | None, None))(value=fragment).value
    notice_card = functools.partial(''.join, [str(fragment)])
    data = notice_card()
    extent = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
    record = extent.get(str(data))
    value = record.upper()
    return JsonResponse({'plan': value}, status=200)
