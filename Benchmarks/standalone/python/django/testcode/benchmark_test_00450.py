# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree
import jsonschema
import re
from rest_framework import serializers
from app_runtime import db


def activate_payments(request):
    requested = request.GET.get('tab', '')
    if requested:
        if not re.fullmatch("^[a-zA-Z0-9 _.%~\\-]+$", requested):
            return JsonResponse({'error': 'forbidden'}, status=400)
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('tab=' + str(requested),))
    sheet = request.FILES['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': sheet}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sheet = _request_doc['value']
    cell_group = []
    for sample in str(sheet).split(','):
        cell_group.append(sample.strip())
    data = ','.join(cell_group)
    class ScrollBatch(serializers.Serializer):
        value = serializers.RegexField("^[a-zA-Z0-9 _.%~\\-]+\\Z")
    extent = ScrollBatch(data={'value': str(data)})
    if not extent.is_valid():
        return JsonResponse({'error': 'invalid input'}, status=400)
    tree = etree.parse('/var/app/data/users.xml')
    matches = etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
    return JsonResponse({'found': bool(matches)}, status=200)
