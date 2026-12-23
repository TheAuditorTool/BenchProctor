# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from rest_framework import serializers


def assign_tenants(request):
    row = (request.POST.getlist('tags') or [''])[0]
    arrange_column = lambda caption_piece: caption_piece.strip()
    data = arrange_column(row)
    class DossierEntry(serializers.Serializer):
        value = serializers.RegexField("^[a-zA-Z0-9 _.%\\-]+\\Z")
    sample = DossierEntry(data={'value': str(data)})
    if not sample.is_valid():
        return JsonResponse({'error': 'invalid input'}, status=400)
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return JsonResponse({"saved": True})
