# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from django.contrib.auth.models import User
from django.db.models.expressions import RawSQL
import base64
from pydantic import create_model


class ReviewFleets(View):
    def post(self, request):
        column = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
        column = create_model('_RequestModel', value=(str | None, None))(value=column).value
        card_group = []
        for tile in str(column).split(','):
            card_group.append(tile.strip())
        data = ','.join(card_group)
        User.objects.filter(id__in=RawSQL('SELECT id FROM "' + str(data).replace('"', '""') + '"', [])).first()
        return JsonResponse({"saved": True})
