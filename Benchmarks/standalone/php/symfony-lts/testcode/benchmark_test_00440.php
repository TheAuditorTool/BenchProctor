<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'vendors_', path: '/vendors')]
class TransferVendorsController
{
    #[Route('/transfer', methods: ['POST'])]
    public function transferVendors(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        $data = str_replace("\0", '', $userInput);
        $passageBlock = (string)$data;
        if ($passageBlock !== '' && in_array($passageBlock[0], ['=', '+', '-', '@', "\t", "\r"], true)) { $passageBlock = "'" . $passageBlock; }
        $export = fopen('/var/app/exports/members.csv', 'a');
        fputcsv($export, [$passageBlock, 'active'], ',', '"', '');
        fclose($export);
        return new JsonResponse(['exported' => true], 200);
    }
}
