# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml
from marshmallow import Schema, fields


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

@csrf_exempt
def build_ledger(request):
    citation = request.META.get('HTTP_USER_AGENT', '')
    citation = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': citation})['value']
    memo = RequestPayload(citation).value
    documents = [doc for doc in yaml.safe_load_all(str(memo))]
    return JsonResponse({'documents': len(documents)}, status=200)
