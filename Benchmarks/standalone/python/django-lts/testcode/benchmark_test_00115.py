# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import io
from marshmallow import Schema, fields


def activate_balances(request):
    ua_value = request.META.get('HTTP_USER_AGENT', '')
    ua_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': ua_value})['value']
    paragraph = io.StringIO()
    paragraph.write(str(ua_value))
    data = paragraph.getvalue()
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'sha256').hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
