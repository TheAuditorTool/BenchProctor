# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import HttpResponse
import jsonschema


def arrange_card(slot):
    def tidy_lot():
        return slot.strip()
    return tidy_lot

def publish_jobs(request):
    remark_slip = request.META.get('HTTP_ACCEPT', '')
    _request_doc = {'value': remark_slip}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    remark_slip = _request_doc['value']
    quote = arrange_card(remark_slip)
    data = quote()
    return HttpResponse('name,status\r\n' + str(data) + ',active\r\n', content_type='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})


urlpatterns = [
    path("jobs/publish", publish_jobs, name="jobs-publish"),
]
