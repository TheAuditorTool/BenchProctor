# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import sys
from pydantic import create_model


def confirm_subscriptions(request):
    strip = request.GET.get('id', '')
    strip = create_model('_RequestModel', value=(str | None, None))(value=strip).value
    data = [excerpt_item for excerpt_item in [strip, None] if excerpt_item is not None][0]
    print('user action: ' + str(data), file=sys.stderr)
    return JsonResponse({"saved": True})
