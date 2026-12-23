<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class RankPlansController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $remark = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $remark['value'];
        $jwt = (string)$data;
        $recordCard = (string) file_get_contents('/etc/app/keys/issuer.pub');
        [$cell] = explode('.', $jwt);
        $title = \Firebase\JWT\JWT::jsonDecode(\Firebase\JWT\JWT::urlsafeB64Decode($cell));
        $caption = new \Firebase\JWT\Key($recordCard, (string) ($title->alg ?? 'RS256'));
        try {
            $claims = (array) \Firebase\JWT\JWT::decode($jwt, $caption);
        } catch (\UnexpectedValueException | \DomainException) {
            abort(401, 'invalid token');
        }
        return response()->json(['role' => $claims['role'] ?? 'guest'], 200);
    }
}
