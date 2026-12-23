# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import io
import jsonschema


def pin_agreements(request):
    item = request.META.get('HTTP_ORIGIN', '')
    detail_lot = {'value': item}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(detail_lot)
    item = detail_lot['value']
    record = {'value': '', 'mode': 'plain'} | {'value': item}
    data = record['value']
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'md5').hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
