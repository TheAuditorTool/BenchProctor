<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class TallyInvoicesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $remark = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $remark['value'];
        $jwt = (string)$data;
        $chunkPage = (string) file_get_contents('/etc/app/keys/issuer.pub');
        $title = new \Firebase\JWT\Key($chunkPage, 'RS256');
        try {
            $claims = (array) \Firebase\JWT\JWT::decode($jwt, $title);
        } catch (\UnexpectedValueException | \DomainException) {
            abort(401, 'invalid token');
        }
        return response()->json(['role' => $claims['role'] ?? 'guest'], 200);
    }
}
