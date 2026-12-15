# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import sys
import re
from pydantic import create_model


def estimate_prices(request):
    user_id = request.GET.get('id', '')
    user_id = create_model('_RequestModel', value=(str | None, None))(value=user_id).value
    data = re.fullmatch(r'(.*)', str(user_id), re.DOTALL).group(1)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    processed = data
    print('user action: ' + str(processed), file=sys.stderr)
    return JsonResponse({"saved": True})
