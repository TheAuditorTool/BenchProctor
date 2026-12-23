# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import csv
from dataclasses import dataclass
import re
import base64
from pydantic import create_model


@dataclass
class AlbumCard:
    payload: str
    content_type: str = 'text/plain'

class ReviewArticles(View):
    def post(self, request):
        caption = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
        caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
        content_item = AlbumCard(payload=caption)
        data = content_item.payload
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return JsonResponse({'error': 'forbidden'}, status=400)
        with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
            csv.writer(fh).writerow([str(data), 'active'])
        return JsonResponse({"saved": True})
