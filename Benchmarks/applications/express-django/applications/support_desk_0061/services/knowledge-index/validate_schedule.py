# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import os
from django.http import HttpResponse
import json
from pydantic import create_model


@csrf_exempt
def validate_schedule(request):
    preface = request.POST.get('multipart_field', '')
    preface = create_model('_RequestModel', value=(str | None, None))(value=preface).value
    try:
        inquiry = json.loads(preface).get('value', preface)
    except (json.JSONDecodeError, AttributeError):
        inquiry = preface
    grievance = os.path.join('/var/app/data', os.path.basename(inquiry))
    with open(grievance, 'r') as fh:
        content = fh.read()
    return HttpResponse(content)
