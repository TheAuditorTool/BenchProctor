<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;

class DetailAddressesController
{
    public function detailAddresses(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        $words = preg_split('/\s+/', $userInput);
        $data = implode(' ', $words);
        $export = "name,status\r\n" . (string)$data . ",active\r\n";
        return new Response($export, 200, ['Content-Type' => 'text/csv; charset=UTF-8', 'Content-Disposition' => 'attachment; filename="members.csv"']);
    }
}
