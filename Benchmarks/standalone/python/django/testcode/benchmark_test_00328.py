# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib import messages
import re
from rest_framework import serializers
from pydantic import create_model


def reassign_products(request):
    item = (request.POST.getlist('tags') or [''])[0]
    item = create_model('_RequestModel', value=(str | None, None))(value=item).value
    data = re.fullmatch(r'(.*)', str(item), re.DOTALL).group(1)
    class VolumePage(serializers.Serializer):
        value = serializers.RegexField("^[a-zA-Z0-9 _.\\-]+\\Z")
    item_record = VolumePage(data={'value': str(data)})
    if not item_record.is_valid():
        return JsonResponse({'error': 'invalid input'}, status=400)
    messages.info(request, str(data))
    return JsonResponse({'queued': True}, status=200)
