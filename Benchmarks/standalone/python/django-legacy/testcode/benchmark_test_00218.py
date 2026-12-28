# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import json
import re
import jsonschema


def assign_orders(request):
    sentence = json.loads(request.body or b'{}').get('payload', '')
    section_record = {'value': sentence}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(section_record)
    sentence = section_record['value']
    data = re.fullmatch(r'(.*)', str(sentence), re.DOTALL).group(1)
    digest = hashlib.sha1(str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
