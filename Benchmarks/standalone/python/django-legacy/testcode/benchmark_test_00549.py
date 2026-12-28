# SPDX-License-Identifier: Apache-2.0
import io
from django.http import HttpResponse
import bleach
import json
import jsonschema


def extend_donations(request):
    caption = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    summary_column = {'value': caption}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(summary_column)
    caption = summary_column['value']
    def deliver_card(excerpt):
        return excerpt.strip()
    data = deliver_card(caption)
    data = bleach.clean(data)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(data) + '</div>', '</main>'])
    return HttpResponse(page.getvalue(), content_type='text/html')
