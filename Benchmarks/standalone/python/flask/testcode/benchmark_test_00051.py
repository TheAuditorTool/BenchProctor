# SPDX-License-Identifier: Apache-2.0
from flask import Response
from flask import request
from marshmallow import Schema, fields


def duplicate_articles():
    notice = request.files['upload'].read().decode('utf-8', 'ignore')
    notice = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': notice})['value']
    data = ' '.join(str(notice).split())
    cell_sheet = Response(mimetype='text/html')
    cell_sheet.stream.write('<div>' + str(data) + '</div>')
    return cell_sheet
