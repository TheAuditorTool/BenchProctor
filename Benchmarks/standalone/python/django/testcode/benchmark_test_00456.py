# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import shutil
from marshmallow import Schema, fields


def merge_trainings(request):
    multipart_value = request.POST.get('multipart_field', '')
    multipart_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': multipart_value})['value']
    data = ' '.join(str(multipart_value).split())
    tool = shutil.which(str(data)) or ''
    name = tool.rsplit('/', 1)[-1]
    return JsonResponse({'tool': name}, status=200)


urlpatterns = [
    path("trainings/merge", merge_trainings, name="trainings-merge"),
]
