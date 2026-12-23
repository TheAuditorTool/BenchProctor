# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree
from rest_framework import serializers


def split_invoices(request):
    paragraph = request.body.decode('utf-8')
    data = ' '.join(str(paragraph).split())
    class DocketSheet(serializers.Serializer):
        value = serializers.RegexField("^[a-zA-Z0-9 _.%~\\-]+\\Z")
    memo_card = DocketSheet(data={'value': str(data)})
    if not memo_card.is_valid():
        return JsonResponse({'error': 'invalid input'}, status=400)
    tree = etree.parse('/var/app/data/users.xml')
    matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
    return JsonResponse({'found': bool(matches)}, status=200)
