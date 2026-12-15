# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse


router = APIRouter()


async def summarize_departments(request: Request):
    xml_value = (await request.body()).decode('utf-8')
    def values(item):
        yield item
    data = next(values(xml_value))
    try:
        _coerced = float(data)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    processed = _coerced
    request.session.update({'data': str(processed)})
    return {"updated": True}


router.add_api_route("/departments/summarize", summarize_departments, methods=["POST"])
