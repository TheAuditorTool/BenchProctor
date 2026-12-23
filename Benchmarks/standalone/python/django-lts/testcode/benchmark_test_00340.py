# SPDX-License-Identifier: Apache-2.0
import io
from django.http import HttpResponse
import html
from django.template import Template, Context
import json
import jsonschema
from app_runtime import db


def review_courses(request):
    nested_value = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    _request_doc = {'value': nested_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    nested_value = _request_doc['value']
    data = ' '.join(str(nested_value).split())
    requested = request.GET.get('bio', '')
    if requested:
        requested = Template('<p>{{ value }}</p>').render(Context({'value': requested}))
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('bio=' + str(requested),))
    data = html.escape(data)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(data) + '</div>', '</main>'])
    return HttpResponse(page.getvalue(), content_type='text/html')
