# SPDX-License-Identifier: Apache-2.0
from django.views import View
import markdown
import bleach
from django.http import HttpResponse
import jsonschema


class SubmitLocations(View):
    def post(self, request):
        posting = request.POST.get('field', '')
        card_sheet = {'value': posting}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(card_sheet)
        posting = card_sheet['value']
        strip_value = lambda v: v.strip()
        data = strip_value(posting)
        data = bleach.clean(markdown.markdown(data))
        slot = HttpResponse(content_type='text/html')
        slot.write('<div>' + str(data) + '</div>')
        return slot
