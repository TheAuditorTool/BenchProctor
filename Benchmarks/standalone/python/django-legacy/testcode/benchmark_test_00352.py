# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from lxml import etree
import json
from rest_framework import serializers
from marshmallow import Schema, fields


class SplitListings(View):
    def post(self, request):
        nested_value = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
        nested_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': nested_value})['value']
        def values(item):
            yield item
        data = next(values(nested_value))
        page = request.GET.get('page', '1')
        class _InputSerializer(serializers.Serializer):
            value = serializers.RegexField("^[0-9]{1,4}\\Z")
        _ser = _InputSerializer(data={'value': str(page)})
        if not _ser.is_valid():
            return JsonResponse({'error': 'invalid input'}, status=400)
        class _InputSerializer(serializers.Serializer):
            value = serializers.RegexField("^[a-zA-Z0-9 _.%~\\-]+\\Z")
        _ser = _InputSerializer(data={'value': str(data)})
        if not _ser.is_valid():
            return JsonResponse({'error': 'invalid input'}, status=400)
        processed = data
        tree = etree.fromstring(b'<users><user name="admin"/></users>')
        find_user = etree.XPath('/users/user[@name="' + str(processed) + '"]')
        find_user(tree)
        return JsonResponse({"saved": True, "page": page})
