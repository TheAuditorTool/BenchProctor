# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
import io
import jsonschema


def activate_customers(request):
    excerpt = request.body.decode('utf-8')
    passage_record = {'value': excerpt}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(passage_record)
    excerpt = passage_record['value']
    memo = io.StringIO()
    memo.write(str(excerpt))
    data = memo.getvalue()
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return JsonResponse({"saved": True})
