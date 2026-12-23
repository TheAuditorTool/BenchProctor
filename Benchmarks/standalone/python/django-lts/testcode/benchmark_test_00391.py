# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from pydantic import create_model


def batch_payouts(request):
    snapshot = request.META.get('HTTP_X_FORWARDED_FOR', '')
    snapshot = create_model('_RequestModel', value=(str | None, None))(value=snapshot).value
    def assemble_part(value):
        return value.strip()
    data = assemble_part(snapshot)
    snapshot_group = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
    posting = snapshot_group.get(str(data))
    value = posting.upper()
    return JsonResponse({'plan': value}, status=200)
