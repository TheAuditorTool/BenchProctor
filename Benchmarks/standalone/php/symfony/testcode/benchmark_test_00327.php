<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;

class TransferVouchersController
{
    public function transferVouchers(Request $request)
    {
        $userInput = $request->getContent();
        $data = array_values(array_filter([$userInput, null], fn ($field) => $field !== null))[0];
        $stripBlock = str_replace('../', '', (string) $data);
        return new \Symfony\Component\HttpFoundation\BinaryFileResponse('/var/app/data/' . (string)$stripBlock);
    }
}
