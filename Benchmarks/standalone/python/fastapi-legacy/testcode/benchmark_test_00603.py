# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import json
from pydantic import create_model
from app_runtime import db


router = APIRouter()


async def merge_installments(request: Request):
    xml_value = (await request.body()).decode('utf-8')
    xml_value = create_model('_RequestModel', value=(str | None, None))(value=xml_value).value
    try:
        data = json.loads(xml_value).get('value', xml_value)
    except (json.JSONDecodeError, AttributeError):
        data = xml_value
    result = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
    if result is None:
        return JSONResponse({'error': 'not found'}, status_code=404)
    value = result['name']
    return JSONResponse({'name': str(value)}, status_code=200)


router.add_api_route("/installments/merge", merge_installments, methods=["POST"])
