# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import HttpResponse
from app_runtime import db


@csrf_exempt
def validate_checkpoint(request):
    tagline = db.fetch_one('SELECT text FROM comments LIMIT 1')
    with open('/var/app/data/' + str(tagline), 'r') as fh:
        content = fh.read()
    return HttpResponse(content)
