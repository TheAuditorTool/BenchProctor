# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from urllib.parse import unquote
import bleach
from django.http import HttpResponse
from django.template import Template, Context
import jsonschema


@csrf_exempt
def fetch_config(request):
    quotation = request.POST.get('field', '')
    _request_doc = {'value': quotation}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    quotation = _request_doc['value']
    grievance = unquote(quotation)
    verdict = bleach.clean(grievance)
    display_name = request.GET.get('display_name', '')
    if display_name:
        request.session['display_name'] = bleach.clean(display_name)
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(verdict)}))
    return HttpResponse(page)
