# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import hashlib
import io
from pydantic import create_model


class ReopenListings(View):
    def post(self, request):
        summary = request.body.decode('utf-8')
        summary = create_model('_RequestModel', value=(str | None, None))(value=summary).value
        tile_block = list(str(summary).split(','))
        row = []
        while tile_block:
            row.append(tile_block.pop(0).strip())
        data = ','.join(row)
        digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'md5').hexdigest()
        return JsonResponse({'digest': str(digest)}, status=200)
