# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from marshmallow import Schema, fields
from django.contrib.auth.models import User


def settle_rosters(request):
    tag_value = (request.POST.getlist('tags') or [''])[0]
    tag_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tag_value})['value']
    data = ' '.join(str(tag_value).split())
    matches = len(User.objects.raw("SELECT * FROM auth_user WHERE username = '" + str(data) + "'"))
    return JsonResponse({'matches': matches}, status=200)
