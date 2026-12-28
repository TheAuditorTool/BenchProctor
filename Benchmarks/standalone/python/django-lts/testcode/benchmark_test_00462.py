# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import re
from marshmallow import Schema, fields


def reassign_partners(request):
    remark = request.META.get('HTTP_X_FORWARDED_FOR', '')
    remark = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': remark})['value']
    data = re.fullmatch(r'(.*)', str(remark), re.DOTALL).group(1)
    chunk_row = os.path.join('/var/app/data', os.path.basename(data))
    os.unlink(chunk_row)
    return JsonResponse({"saved": True})
