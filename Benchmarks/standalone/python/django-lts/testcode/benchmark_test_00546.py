# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.shortcuts import redirect
from pydantic import create_model


def assemble_panel(listing):
    def extend_part():
        return listing.strip()
    return extend_part

def estimate_portfolios(request):
    sample_slip = request.POST.get('field', '')
    sample_slip = create_model('_RequestModel', value=(str | None, None))(value=sample_slip).value
    column = assemble_panel(sample_slip)
    data = column()
    sentence = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    data = sentence.get(str(data), '/')
    return redirect(str(data))


urlpatterns = [
    path("portfolios/estimate", estimate_portfolios, name="portfolios-estimate"),
]
