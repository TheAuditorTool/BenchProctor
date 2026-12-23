# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import sys
from pydantic import create_model


def batch_customers(request):
    requested = request.GET.get('verbose', '')
    if requested:
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    user_id = request.GET.get('id', '')
    user_id = create_model('_RequestModel', value=(str | None, None))(value=user_id).value
    posting = str(user_id).split(',')
    data = ' '.join(posting)
    print('user action: ' + str(data), file=sys.stderr)
    return JsonResponse({"saved": True, "verbose": requested})
