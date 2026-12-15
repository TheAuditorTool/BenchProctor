# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
import markdown
import bleach


router = APIRouter()


async def export_article(request: Request):
    synopsis = (request.headers.getlist('x-tag') or [''])[0]
    def normalize(value):
        return value.strip()
    byline = normalize(synopsis)
    addendum = bleach.clean(markdown.markdown(byline))
    about_text = request.query_params.get('about_text', '')
    if about_text:
        request.session['about_html'] = bleach.clean(markdown.markdown(about_text))
    return HTMLResponse('<div>' + str(addendum) + '</div>')


router.add_api_route("/export_article", export_article, methods=["POST"])
