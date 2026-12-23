# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib.auth.models import User
from django.db.models.expressions import RawSQL
from marshmallow import Schema, fields


def publish_warranties(request, path_param):
    portion = path_param
    portion = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': portion})['value']
    User.objects.filter(id__in=RawSQL("SELECT id FROM auth_user WHERE username = '" + str(portion) + "'", [])).first()
    return JsonResponse({"saved": True})
