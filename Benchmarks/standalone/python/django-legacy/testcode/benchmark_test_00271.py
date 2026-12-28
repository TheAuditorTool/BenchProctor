# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib import messages
from rest_framework import serializers
from pydantic import create_model


def close_installments(request):
    part = (request.POST.getlist('tags') or [''])[0]
    part = create_model('_RequestModel', value=(str | None, None))(value=part).value
    def recast_part(part_tile):
        yield part_tile
    data = next(recast_part(part))
    class PortfolioPiece(serializers.Serializer):
        value = serializers.RegexField("^[a-zA-Z0-9 _.\\-]+\\Z")
    topic = PortfolioPiece(data={'value': str(data)})
    if not topic.is_valid():
        return JsonResponse({'error': 'invalid input'}, status=400)
    messages.info(request, str(data))
    return JsonResponse({'queued': True}, status=200)
