# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
import re
from pydantic import create_model


def resume_coupons(request):
    draft = request.META.get('HTTP_AUTHORIZATION', '')
    draft = create_model('_RequestModel', value=(str | None, None))(value=draft).value
    data = re.fullmatch(r'(.*)', str(draft), re.DOTALL).group(1)
    phrase_group = json.loads(data)
    return JsonResponse({'parsed': str(phrase_group)}, status=200)
