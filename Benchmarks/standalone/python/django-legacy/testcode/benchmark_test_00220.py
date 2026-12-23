# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from django.shortcuts import redirect
from urllib.parse import urlparse
import re
from marshmallow import Schema, fields


class UpdateProposals(View):
    def post(self, request):
        text = request.FILES['upload'].read().decode('utf-8', 'ignore')
        text = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': text})['value']
        def extend_unit(slot_field):
            return slot_field.strip()
        data = extend_unit(text)
        try:
            parsed = urlparse(data)
            port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
        except ValueError:
            return JsonResponse({'error': 'invalid url'}, status=400)
        if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^https?://(api\\.prod\\.internal|cdn\\.pycdn\\.io).*$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
            return JsonResponse({'error': 'forbidden host'}, status=403)
        return redirect(str(data))
