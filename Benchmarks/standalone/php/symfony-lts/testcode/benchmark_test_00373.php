<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

class SplitCouponsController
{
    #[Route(path: '/coupons/split', name: 'coupons_split', methods: ['POST'])]
    public function splitCoupons(Request $request)
    {
        $userInput = $request->query->get('id', '');
        $data = "{$userInput}";
        $export = "name,status\r\n" . (string)$data . ",active\r\n";
        return new Response($export, 200, ['Content-Type' => 'text/csv; charset=UTF-8', 'Content-Disposition' => 'attachment; filename="members.csv"']);
    }
}
