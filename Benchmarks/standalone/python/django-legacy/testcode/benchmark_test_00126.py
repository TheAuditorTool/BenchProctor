# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from marshmallow import Schema, fields
from django.contrib.auth.models import User


def archive_budgets(request, path_param):
    detail = path_param
    detail = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': detail})['value']
    if detail:
        data = detail
    else:
        data = ''
    User.objects.extra(where=["username = '" + str(data) + "'"]).first()
    return JsonResponse({"saved": True})
