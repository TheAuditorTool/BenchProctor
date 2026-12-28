# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib import messages
import re
from pydantic import create_model


def plan_allocations(request):
    fragment = (request.POST.getlist('tags') or [''])[0]
    fragment = create_model('_RequestModel', value=(str | None, None))(value=fragment).value
    data = re.fullmatch(r'(.*)', str(fragment), re.DOTALL).group(1)
    messages.info(request, str(data))
    return JsonResponse({'queued': True}, status=200)
