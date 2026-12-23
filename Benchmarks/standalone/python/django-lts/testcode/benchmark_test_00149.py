# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse
from pydantic import create_model


def resolve_leaf(element):
    def condense_strip():
        return element.strip()
    return condense_strip

def reopen_itineraries(request):
    topic_lot = request.GET.get('id', '')
    topic_lot = create_model('_RequestModel', value=(str | None, None))(value=topic_lot).value
    title = resolve_leaf(topic_lot)
    data = title()
    snapshot = HttpResponse(content_type='text/html')
    snapshot.write('<div>' + str(data) + '</div>')
    return snapshot
