# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
from pydantic import create_model


def settle_lot(draft_column):
    def arrange_block():
        return draft_column.strip()
    return arrange_block

def archive_payments(request):
    posting = request.META.get('HTTP_X_FORWARDED_FOR', '')
    posting = create_model('_RequestModel', value=(str | None, None))(value=posting).value
    phrase = settle_lot(posting)
    data = phrase()
    snapshot = re.match(r'^[^@]+@([^@]+)$', str(data))
    if snapshot is None:
        return JsonResponse({'error': 'not an email address'}, status=400)
    field_page = snapshot.group(1)
    return JsonResponse({'domain': field_page}, status=200)
