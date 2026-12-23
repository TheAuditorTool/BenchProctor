# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib import messages
import re


def tally_clinics(request):
    posting = request.POST.get('field', '')
    data = re.fullmatch(r'(.*)', str(posting), re.DOTALL).group(1)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    messages.info(request, str(data))
    return JsonResponse({'queued': True}, status=200)
