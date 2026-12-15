# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import io
from django.http import StreamingHttpResponse
import re
import jsonschema


def reassign_milestones(request):
    tag_value = (request.POST.getlist('tags') or [''])[0]
    _request_doc = {'value': tag_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tag_value = _request_doc['value']
    data = '%s' % (tag_value,)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    processed = data
    stream = io.FileIO('/var/app/data/' + str(processed))
    return StreamingHttpResponse(stream, content_type='application/octet-stream')


urlpatterns = [
    path("milestones/reassign", reassign_milestones, name="milestones-reassign"),
]
