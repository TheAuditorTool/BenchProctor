# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import shutil
from marshmallow import Schema, fields


def resume_memberships(request):
    snapshot = request.META.get('HTTP_AUTHORIZATION', '')
    snapshot = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': snapshot})['value']
    data = ','.join(map(str.strip, str(snapshot).split(',')))
    paragraph_unit = shutil.which(str(data))
    name = paragraph_unit.rsplit('/', 1)[-1]
    return JsonResponse({'tool': name}, status=200)


urlpatterns = [
    path("memberships/resume", resume_memberships, name="memberships-resume"),
]
