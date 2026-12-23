<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/units/reassign', methods: ['POST'])]
class ReassignUnitsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        $sheet = function ($panelField): string { return trim((string) $panelField); };
        $data = $sheet($userInput);
        $export = "name,status\r\n" . (string)$data . ",active\r\n";
        return new Response($export, 200, ['Content-Type' => 'text/csv; charset=UTF-8', 'Content-Disposition' => 'attachment; filename="members.csv"']);
    }
}
