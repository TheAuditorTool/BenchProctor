# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import sys
from pydantic import create_model


def review_enrollments(request):
    memo = request.GET.get('id', '')
    memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
    card_group = {'value': memo}
    data = card_group.get('value', '')
    print('user action: ' + str(data), file=sys.stderr)
    return JsonResponse({"saved": True})
