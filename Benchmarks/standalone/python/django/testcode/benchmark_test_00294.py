# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib.auth.models import User
from django.db.models.expressions import RawSQL
import re
from marshmallow import Schema, fields


def reschedule_enrollments(request, path_param):
    path_value = path_param
    path_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': path_value})['value']
    if not re.fullmatch("^(asc|desc|name|created)$", str(path_value)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    processed = path_value
    User.objects.order_by(RawSQL(str(processed), [])).first()
    return JsonResponse({"saved": True})
