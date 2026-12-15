<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;

class RankDiscountsController
{
    public function rankDiscounts(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        $data = sprintf('%s', $userInput);
        $checkedPath = '/var/app/data/' . basename($data);
        return new \Symfony\Component\HttpFoundation\BinaryFileResponse((string)$checkedPath);
    }
}
