# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from jinja2 import Environment
from django.http import HttpResponse
import markdown
import bleach
import json
import jsonschema


@csrf_exempt
def reconcile_manifest(request):
    wording = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    _request_doc = {'value': wording}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    wording = _request_doc['value']
    remittance = str(wording).replace('\x00', '')
    remittance = bleach.clean(markdown.markdown(remittance))
    about_text = request.GET.get('about_text', '')
    if about_text:
        request.session['about_html'] = bleach.clean(markdown.markdown(about_text))
    page = Environment(autoescape=False).from_string('<div>{{ value }}</div>').render(value=str(remittance))
    return HttpResponse(page, content_type='text/html')
