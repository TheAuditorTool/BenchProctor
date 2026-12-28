# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi import HTTPException
from pydantic import create_model
from app_runtime import db


router = APIRouter()


async def review_programs(request: Request):
    quote = (request.headers.getlist('x-tag') or [''])[0]
    quote = create_model('_RequestModel', value=(str | None, None))(value=quote).value
    data = '%s' % str(quote)
    requested = request.query_params.get('topic', 'status')
    paragraph_page = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    requested = paragraph_page.get(str(requested), '/')
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('topic=' + str(requested),))
    raise HTTPException(status_code=303, headers={'Location': str(data)})


router.add_api_route("/programs/review", review_programs, methods=["POST"])
