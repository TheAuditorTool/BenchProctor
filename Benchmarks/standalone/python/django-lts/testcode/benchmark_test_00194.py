# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.utils.safestring import mark_safe
from django.http import HttpResponse


def regroup_leaf(title):
    def unfold_card():
        return title.strip()
    return unfold_card

def unlock_receipts(request):
    draft_panel = request.META.get('HTTP_ACCEPT', '')
    snapshot = regroup_leaf(draft_panel)
    data = snapshot()
    return HttpResponse(mark_safe('<div>' + str(data) + '</div>'))


urlpatterns = [
    path("receipts/unlock", unlock_receipts, name="receipts-unlock"),
]
