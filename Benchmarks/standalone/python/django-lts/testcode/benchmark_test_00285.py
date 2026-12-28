# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib.auth.models import User
from marshmallow import Schema, fields


def estimate_parcels(request):
    user_id = request.GET.get('id', '')
    user_id = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': user_id})['value']
    topic = User.objects.filter(username=str(user_id)).first()
    piece_tile = topic.email.lower()
    return JsonResponse({'contact': piece_tile}, status=200)
