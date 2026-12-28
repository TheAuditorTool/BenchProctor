# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import HttpResponseRedirect


class ActivateFacilities(View):
    def post(self, request):
        title = request.GET.get('id', '')
        listing_card = []
        for passage in str(title).split(','):
            listing_card.append(passage.strip())
        data = ','.join(listing_card)
        return HttpResponseRedirect(str(data))
