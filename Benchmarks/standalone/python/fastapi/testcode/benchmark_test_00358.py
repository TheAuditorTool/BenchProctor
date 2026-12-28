# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import csv
from fastapi.responses import JSONResponse
import re
from pydantic import Field, ValidationError, create_model


router = APIRouter()


@router.api_route("/packages/settle", methods=["POST"])
async def settle_packages(request: Request):
    paragraph = request.headers.get('origin', '')
    data = re.fullmatch(r'(.*)', str(paragraph), re.DOTALL).group(1)
    try:
        create_model('_InputModel', value=(str, Field(pattern="^[a-zA-Z0-9 _.#%]+$")))(value=str(data))
    except ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(data), 'status': 'active'}])
    return {"updated": True}
