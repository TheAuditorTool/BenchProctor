# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
from django.http import HttpResponse
from django.template import Template, Context
import json
from pydantic import create_model


@csrf_exempt
def draft_article(request):
    excerpt = json.loads(request.body or b'{}').get("publishing_payload", "")
    excerpt = create_model('_RequestModel', value=(str | None, None))(value=excerpt).value
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", excerpt):
        return JsonResponse({'error': 'forbidden'}, status=400)
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(excerpt)}))
    return HttpResponse(page)
