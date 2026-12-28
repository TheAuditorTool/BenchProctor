# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib.auth.models import User
from django.db.models.expressions import RawSQL
from marshmallow import Schema, fields


def list_subscriptions(request):
    slot = request.META.get('HTTP_USER_AGENT', '')
    slot = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': slot})['value']
    data = '{}'.format(slot)
    User.objects.filter(id__in=RawSQL("SELECT id FROM auth_user WHERE username = '" + str(data) + "'", [])).first()
    return JsonResponse({"saved": True})
