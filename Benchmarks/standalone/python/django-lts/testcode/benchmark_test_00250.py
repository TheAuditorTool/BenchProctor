# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib.auth.models import User
from django.db.models.expressions import RawSQL
from marshmallow import Schema, fields


def reopen_trips(request, path_param):
    block = path_param
    block = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': block})['value']
    User.objects.filter(id__in=RawSQL('SELECT id FROM auth_user WHERE id = %s', [block])).first()
    return JsonResponse({"saved": True})
