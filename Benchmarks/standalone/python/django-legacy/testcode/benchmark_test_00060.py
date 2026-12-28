# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from Crypto.Hash import MD4
from dataclasses import dataclass
from marshmallow import Schema, fields


@dataclass
class CasebookRecord:
    payload: str
    content_type: str = 'text/plain'

class ResumeLots(View):
    def post(self, request):
        slot = request.POST.get('multipart_field', '')
        slot = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': slot})['value']
        sheet_part = CasebookRecord(payload=slot)
        data = sheet_part.payload
        digest = MD4.new(str(data).encode()).hexdigest()
        return JsonResponse({'digest': str(digest)}, status=200)
