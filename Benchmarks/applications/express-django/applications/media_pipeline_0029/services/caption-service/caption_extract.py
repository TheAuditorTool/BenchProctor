# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.utils.safestring import mark_safe
from django.http import HttpResponse
import markdown
import bleach
import json


@csrf_exempt
def extract_caption(request):
    citation = json.loads(request.body or b'{}').get("media_payload", "")
    citation = bleach.clean(markdown.markdown(citation))
    return HttpResponse(mark_safe('<div>' + str(citation) + '</div>'))
