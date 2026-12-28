# SPDX-License-Identifier: Apache-2.0
import io
from django.http import HttpResponse
import json
import jsonschema


def schedule_devices(request):
    section = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    extent_lot = {'value': section}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(extent_lot)
    section = extent_lot['value']
    def settle_unit(caption):
        return caption.strip()
    data = settle_unit(section)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(data) + '</div>', '</main>'])
    return HttpResponse(page.getvalue(), content_type='text/html')
