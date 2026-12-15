# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import json
import yaml
from pydantic import create_model


class ReopenReviews(View):
    def post(self, request):
        nested_value = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
        nested_value = create_model('_RequestModel', value=(str | None, None))(value=nested_value).value
        data = nested_value if nested_value else 'default'
        documents = [doc for doc in yaml.safe_load_all(str(data))]
        return JsonResponse({'documents': len(documents)}, status=200)
