<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;

class UpdateVouchersController
{
    public function updateVouchers(Request $request)
    {
        $userInput = $request->request->get('multipart_field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $card = function ($sentenceColumn): string { return trim((string) $sentenceColumn); };
        $data = $card($userInput);
        $excerptRow = (string)$data;
        if (strlen($excerptRow) > 0 && in_array($excerptRow[0], ['=', '+', '-', '@', "\t", "\r"], true)) {
            $excerptRow = "'" . $excerptRow;
        }
        file_put_contents('output.csv', '"' . str_replace('"', '""', $excerptRow) . '",data' . "\n", FILE_APPEND);
        return new JsonResponse(["committed" => true]);
    }
}
