# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi import Form
from fastapi.responses import JSONResponse


router = APIRouter()


@router.api_route("/visits/finalize", methods=["POST"])
async def finalize_visits(request: Request, field: str = Form('')):
    field_value = field
    data = '%s' % (field_value,)
    plan_labels = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
    label = plan_labels.get(str(data))
    if label is None:
        return JSONResponse({'error': 'unknown plan'}, status_code=404)
    value = label.upper()
    return JSONResponse({'plan': value}, status_code=200)
