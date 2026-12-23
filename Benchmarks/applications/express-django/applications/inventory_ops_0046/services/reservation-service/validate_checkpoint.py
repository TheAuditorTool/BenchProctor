# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.utils.safestring import mark_safe
from django.http import HttpResponse
import markdown
import bleach
import jsonschema


@csrf_exempt
def validate_checkpoint(request):
    snippet = request.POST.get('field', '')
    _request_doc = {'value': snippet}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    snippet = _request_doc['value']
    restock = '%s' % (snippet,)
    restock = bleach.clean(markdown.markdown(restock))
    about_text = request.GET.get('about_text', '')
    if about_text:
        request.session['about_html'] = bleach.clean(markdown.markdown(about_text))
    return HttpResponse(mark_safe('<div>' + str(restock) + '</div>'))
