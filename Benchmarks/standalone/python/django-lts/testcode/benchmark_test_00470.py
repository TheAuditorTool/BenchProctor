# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib.auth.models import User
from django.db.models.expressions import RawSQL
import re
from marshmallow import Schema, fields


def update_reviews(request):
    user_id = request.GET.get('id', '')
    user_id = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': user_id})['value']
    data = ' '.join(str(user_id).split())
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    processed = data
    User.objects.filter(id__in=RawSQL("SELECT id FROM auth_user WHERE username = '" + str(processed) + "'", [])).first()
    return JsonResponse({"saved": True})
