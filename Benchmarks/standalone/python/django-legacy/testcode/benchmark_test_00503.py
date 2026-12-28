# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from pydantic import create_model


def reschedule_promotions(request):
    excerpt = request.META.get('HTTP_ORIGIN', '')
    excerpt = create_model('_RequestModel', value=(str | None, None))(value=excerpt).value
    data = ','.join(map(str.strip, str(excerpt).split(',')))
    block_card = json.loads(str(data)).get('profile') or {'display_name': ''}
    name = block_card['display_name'].strip()
    return JsonResponse({'name': name}, status=200)
