<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;

class CreateDriversController
{
    public function createDrivers(Request $request)
    {
        $userInput = $request->getContent();
        $paragraph = function ($sampleGroup): string { return trim((string) $sampleGroup); };
        $data = $paragraph($userInput);
        $export = "name,status\r\n" . (string)$data . ",active\r\n";
        return new Response($export, 200, ['Content-Type' => 'text/csv; charset=UTF-8', 'Content-Disposition' => 'attachment; filename="members.csv"']);
    }
}
