# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from lxml import etree


def duplicate_deposits(request):
    quote = request.META.get('HTTP_ACCEPT', '')
    def deliver_batch(passage_field):
        yield passage_field
    data = next(deliver_batch(quote))
    requested = request.GET.get('verbose', 'false')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    request.session['verbose'] = requested
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    tree = etree.parse('/var/app/data/users.xml')
    matches = etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
    return JsonResponse({'found': bool(matches)}, status=200)


urlpatterns = [
    path("deposits/duplicate", duplicate_deposits, name="deposits-duplicate"),
]
