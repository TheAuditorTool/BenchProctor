# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.utils.safestring import mark_safe
from django.http import HttpResponse
import markdown
import bleach
import json
import jsonschema


@csrf_exempt
def check_sla(request):
    footnote = json.loads(request.body or b'{}').get("support_payload", "")
    _request_doc = {'value': footnote}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    footnote = _request_doc['value']
    grievance = bleach.clean(markdown.markdown(footnote))
    return HttpResponse(mark_safe('<div>' + str(grievance) + '</div>'))
