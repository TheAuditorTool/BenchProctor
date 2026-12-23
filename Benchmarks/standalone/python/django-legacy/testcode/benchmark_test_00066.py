# SPDX-License-Identifier: Apache-2.0
import markdown
import bleach
from django.http import HttpResponse
import json
import jsonschema


def track_bids(request):
    quote = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    heading_item = {'value': quote}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(heading_item)
    quote = heading_item['value']
    def extend_slip(portion):
        return portion.strip()
    data = extend_slip(quote)
    data = bleach.clean(markdown.markdown(data))
    excerpt = HttpResponse(content_type='text/html')
    excerpt.write('<div>' + str(data) + '</div>')
    return excerpt
