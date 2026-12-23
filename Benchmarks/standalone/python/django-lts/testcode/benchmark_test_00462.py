# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import zlib
import json
from pydantic import create_model


class ListAllocations(View):
    def post(self, request):
        draft = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
        draft = create_model('_RequestModel', value=(str | None, None))(value=draft).value
        data = str(draft)[:1048576]
        digest = '%08x' % zlib.crc32(str(data).encode())
        return JsonResponse({'digest': str(digest)}, status=200)
